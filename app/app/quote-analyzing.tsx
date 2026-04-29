import { useEffect } from 'react';
import { View, Text, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

const STEPS = [
  { text: '识别报价单文字内容', done: true },
  { text: '提取材料和人工单价', done: true },
  { text: '对比本地市场价格数据', active: true },
  { text: '检测漏项和隐性增项', pending: true },
  { text: '生成审核报告', pending: true },
];

export default function QuoteAnalyzingScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/quote-result');
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        {/* Nav */}
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>AI报价审核</Text>
        </View>

        {/* Spinner card */}
        <View style={styles.spinnerCard}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.spinnerTitle}>AI 正在分析你的报价单</Text>
          <Text style={styles.spinnerSub}>预计需要 15-30 秒</Text>
        </View>

        {/* Progress steps */}
        <View style={styles.steps}>
          {STEPS.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              {step.done && <Text style={styles.stepDone}>✓</Text>}
              {step.active && <View style={styles.stepActiveDot} />}
              {step.pending && <View style={styles.stepPendingDot} />}
              <Text style={[
                styles.stepText,
                step.done && { color: Colors.primary },
                step.active && { color: Colors.ink, fontWeight: '500' },
                step.pending && { color: Colors.muted },
              ]}>
                {step.text}
              </Text>
            </View>
          ))}
        </View>

        {/* Tip */}
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>💡</Text>
          <Text style={styles.tipText}>审核基于 28,000+ 份历史报价数据训练</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  container: { flex: 1, paddingHorizontal: Spacing.base },
  navBar: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  spinnerCard: {
    alignItems: 'center', gap: Spacing.md,
    paddingTop: Spacing.xxl, paddingBottom: Spacing.xl,
  },
  spinnerTitle: { ...Typography.titleMd, color: Colors.ink, marginTop: Spacing.lg },
  spinnerSub: { ...Typography.bodySm, color: Colors.muted },
  steps: {
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.lg, gap: Spacing.md,
  },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  stepDone: { fontSize: 16, color: Colors.primary, fontWeight: '700', width: 20, textAlign: 'center' },
  stepActiveDot: {
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  stepPendingDot: {
    width: 10, height: 10, borderRadius: 5,
    borderWidth: 1.5, borderColor: Colors.hairline,
  },
  stepText: { ...Typography.bodySm, flex: 1 },
  tipCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    marginTop: Spacing.lg,
  },
  tipIcon: { fontSize: 16 },
  tipText: { ...Typography.bodySm, color: Colors.muted },
});
