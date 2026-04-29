import { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { uploadQuote, fetchQuoteReview } from '../src/lib/api-quotes';

const STEPS = [
  { text: '识别报价单文字内容', done: true },
  { text: '提取材料和人工单价', done: true },
  { text: '对比本地市场价格数据', active: true },
  { text: '检测漏项和隐性增项', pending: true },
  { text: '生成审核报告', pending: true },
];

export default function QuoteAnalyzingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ source_name?: string; raw_text?: string; project_id?: string }>();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const run = async () => {
      try {
        const quote = await uploadQuote({
          source_name: params.source_name,
          raw_text: params.raw_text,
          project_id: params.project_id ? Number(params.project_id) : undefined,
        });

        if (!quote || ignore) return;

        // In dev mode the backend creates a review immediately.
        // Poll briefly to fetch it, then navigate.
        let reviewId: number | null = null;
        for (let i = 0; i < 10; i++) {
          const review = await fetchQuoteReview(quote.id);
          if (review && !ignore) { reviewId = review.id; break; }
          await new Promise((r) => setTimeout(r, 1500));
        }

        if (!ignore && reviewId) {
          router.replace({ pathname: '/quote-result', params: { review_id: String(reviewId) } });
        } else if (!ignore) {
          setError('审核超时，请稍后重试');
        }
      } catch {
        if (!ignore) setError('分析失败，请重试');
      }
    };

    run();
    return () => { ignore = true; };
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
          {error ? (
            <>
              <Text style={styles.errorTitle}>{error}</Text>
              <Pressable style={styles.retryBtn} onPress={() => setError(null)}>
                <Text style={styles.retryBtnText}>重试</Text>
              </Pressable>
            </>
          ) : (
            <>
              <ActivityIndicator size="large" color={Colors.primary} />
              <Text style={styles.spinnerTitle}>AI 正在分析你的报价单</Text>
              <Text style={styles.spinnerSub}>预计需要 15-30 秒</Text>
            </>
          )}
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
  errorTitle: { ...Typography.titleMd, color: '#ff385c', marginTop: Spacing.lg },
  retryBtn: {
    marginTop: Spacing.md,
    backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md,
  },
  retryBtnText: { ...Typography.buttonMd, color: Colors.onPrimary },
});
