import { useState } from 'react';
import {
  View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { useAuthStore } from '../src/stores';
import { api } from '../src/lib/api';

export default function LoginScreen() {
  const router = useRouter();
  const { setUser, setToken } = useAuthStore();

  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);

  function startCountdown() {
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) { clearInterval(timer); return 0; }
        return prev - 1;
      });
    }, 1000);
  }

  async function sendCode() {
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      setError('请输入正确的手机号');
      return;
    }
    setLoading(true);
    setError(null);
    const res = await api.post('/api/auth/sms', { phone });
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    setStep('code');
    startCountdown();
  }

  async function login() {
    if (code.length < 4) { setError('请输入验证码'); return; }
    setLoading(true);
    setError(null);
    const res = await api.post<{ access_token: string; user: any }>('/api/auth/login', { phone, code });
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    if (res.data) {
      setToken(res.data.access_token);
      setUser(res.data.user);
      router.replace('/');
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        {/* Logo */}
        <View style={styles.logoSection}>
          <Text style={styles.logoIcon}>🏠</Text>
          <Text style={styles.logoText}>装好家</Text>
          <Text style={styles.logoSub}>装修AI防坑助手</Text>
        </View>

        {step === 'phone' ? (
          /* Phone input */
          <View style={styles.form}>
            <Text style={styles.label}>手机号登录</Text>
            <TextInput
              style={styles.input}
              placeholder="请输入手机号"
              placeholderTextColor={Colors.muted}
              keyboardType="phone-pad"
              maxLength={11}
              value={phone}
              onChangeText={setPhone}
              autoFocus
            />
            <Pressable
              style={[styles.btn, loading && styles.btnDisabled]}
              onPress={sendCode}
              disabled={loading}
            >
              <Text style={styles.btnText}>{loading ? '发送中...' : '获取验证码'}</Text>
            </Pressable>
          </View>
        ) : (
          /* Code input */
          <View style={styles.form}>
            <Text style={styles.label}>输入验证码</Text>
            <Text style={styles.phoneHint}>已发送至 {phone}</Text>
            <TextInput
              style={styles.input}
              placeholder="请输入验证码"
              placeholderTextColor={Colors.muted}
              keyboardType="number-pad"
              maxLength={6}
              value={code}
              onChangeText={setCode}
              autoFocus
            />
            <Pressable
              style={[styles.btn, loading && styles.btnDisabled]}
              onPress={login}
              disabled={loading}
            >
              <Text style={styles.btnText}>{loading ? '登录中...' : '登录'}</Text>
            </Pressable>
            <View style={styles.resendRow}>
              <Pressable onPress={sendCode} disabled={countdown > 0}>
                <Text style={[styles.resendLink, countdown > 0 && { color: Colors.muted }]}>
                  {countdown > 0 ? `重新发送 (${countdown}s)` : '重新发送验证码'}
                </Text>
              </Pressable>
              <Pressable onPress={() => { setStep('phone'); setCode(''); }}>
                <Text style={styles.changeLink}>更换手机号</Text>
              </Pressable>
            </View>
          </View>
        )}

        {error && <Text style={styles.error}>{error}</Text>}

        <Text style={styles.agreement}>
          登录即表示同意《用户服务协议》和《隐私政策》
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  container: { flex: 1, paddingHorizontal: Spacing.xl },
  logoSection: { alignItems: 'center', paddingTop: 80, paddingBottom: 48, gap: Spacing.sm },
  logoIcon: { fontSize: 48 },
  logoText: { ...Typography.displayXl, color: Colors.ink },
  logoSub: { ...Typography.bodySm, color: Colors.muted },
  form: { gap: Spacing.md },
  label: { ...Typography.titleMd, color: Colors.ink, fontSize: 18 },
  phoneHint: { ...Typography.bodySm, color: Colors.muted, marginTop: -Spacing.sm },
  input: {
    borderWidth: 1, borderColor: Colors.hairline,
    borderRadius: Rounded.sm, height: 56,
    paddingHorizontal: Spacing.md, ...Typography.bodyMd, color: Colors.ink,
  },
  btn: {
    backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    height: 48, justifyContent: 'center', alignItems: 'center',
  },
  btnDisabled: { backgroundColor: Colors.primaryDisabled },
  btnText: { ...Typography.buttonMd, color: Colors.onPrimary },
  resendRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingTop: Spacing.sm,
  },
  resendLink: { ...Typography.bodySm, color: Colors.primary },
  changeLink: { ...Typography.bodySm, color: Colors.muted },
  error: {
    ...Typography.bodySm, color: Colors.error,
    textAlign: 'center', marginTop: Spacing.md,
  },
  agreement: {
    ...Typography.badge, color: Colors.muted,
    textAlign: 'center', position: 'absolute', bottom: 48, left: Spacing.xl, right: Spacing.xl,
  },
});
