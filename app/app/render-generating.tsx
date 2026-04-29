import { useEffect } from 'react';
import {
  View, Text, Pressable, ActivityIndicator, ScrollView, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

const STEPS = [
  { text: '分析房间结构和布局', done: true },
  { text: '提取深度和空间信息', done: true },
  { text: '融合现代简约风格特征', active: true },
  { text: '生成4套效果图', pending: true },
  { text: '优化光照和材质细节', pending: true },
];

export default function RenderGeneratingScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/render-results');
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>AI效果图</Text>
        </View>

        {/* Steps bar */}
        <View style={styles.stepsBar}>
          <View style={styles.stepItem}>
            <View style={styles.stepNumDone}><Text style={styles.stepNumDoneText}>✓</Text></View>
            <Text style={styles.stepTextDone}>上传照片</Text>
          </View>
          <View style={styles.stepLineDone} />
          <View style={styles.stepItem}>
            <View style={styles.stepNumDone}><Text style={styles.stepNumDoneText}>✓</Text></View>
            <Text style={styles.stepTextDone}>选风格</Text>
          </View>
          <View style={styles.stepLineDone} />
          <View style={styles.stepItem}>
            <View style={styles.stepNumActive}><Text style={styles.stepNumText}>3</Text></View>
            <Text style={styles.stepTextActive}>生成</Text>
          </View>
        </View>

        {/* Visual: before → after */}
        <View style={styles.visual}>
          <View style={styles.visBefore}>
            <Text style={styles.visLabel}>你的房间</Text>
          </View>
          <View style={styles.visMiddle}>
            <Text style={styles.visSparkle}>✨</Text>
            <View style={styles.visProgressBar}>
              <View style={[styles.visProgressFill, { width: '65%' }]} />
            </View>
          </View>
          <View style={styles.visAfter}>
            <Text style={styles.visLabel}>生成中...</Text>
          </View>
        </View>

        {/* Status */}
        <View style={styles.status}>
          <Text style={styles.statusPct}>65%</Text>
          <Text style={styles.statusText}>正在融合现代简约风格...</Text>
          <Text style={styles.statusTime}>预计还需 12 秒</Text>
        </View>

        {/* Progress list */}
        <View style={styles.progressList}>
          {STEPS.map((step, i) => (
            <View key={i} style={styles.progressItem}>
              {step.done && <Text style={styles.progressDone}>✓</Text>}
              {step.active && <ActivityIndicator size="small" color={Colors.primary} />}
              {step.pending && <View style={styles.progressPending} />}
              <Text style={[
                styles.progressText,
                step.done && { color: Colors.primary },
                step.active && { color: Colors.ink, fontWeight: '500' },
                step.pending && { color: Colors.muted },
              ]}>
                {step.text}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.tip}>
          <Text style={styles.tipText}>💡 生成期间你可以浏览同风格案例获取灵感</Text>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  navBar: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  stepsBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, gap: Spacing.xs,
  },
  stepItem: { alignItems: 'center', gap: 4 },
  stepNumDone: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center',
  },
  stepNumDoneText: { ...Typography.badge, color: Colors.onPrimary, fontWeight: '700' },
  stepNumActive: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center',
  },
  stepNumText: { ...Typography.badge, color: Colors.onPrimary, fontWeight: '700' },
  stepTextDone: { ...Typography.badge, color: Colors.primary },
  stepTextActive: { ...Typography.badge, color: Colors.primary, fontWeight: '600' },
  stepLineDone: { flex: 1, height: 2, backgroundColor: Colors.primary, marginHorizontal: Spacing.xs },
  visual: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: Spacing.base, marginTop: Spacing.xl,
    gap: Spacing.md,
  },
  visBefore: {
    flex: 1, height: 120, borderRadius: Rounded.md,
    backgroundColor: '#f5f0eb', justifyContent: 'flex-end',
    padding: Spacing.sm,
  },
  visMiddle: { alignItems: 'center', gap: Spacing.sm, width: 60 },
  visSparkle: { fontSize: 20 },
  visProgressBar: {
    width: '100%', height: 4, borderRadius: 2,
    backgroundColor: Colors.hairlineSoft,
  },
  visProgressFill: { height: 4, borderRadius: 2, backgroundColor: Colors.primary },
  visAfter: {
    flex: 1, height: 120, borderRadius: Rounded.md,
    backgroundColor: '#f8e8e0', justifyContent: 'flex-end',
    padding: Spacing.sm,
  },
  visLabel: { ...Typography.badge, color: Colors.muted },
  status: { alignItems: 'center', marginTop: Spacing.lg, gap: Spacing.xs },
  statusPct: { ...Typography.displayMd, color: Colors.ink, fontSize: 32 },
  statusText: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  statusTime: { ...Typography.badge, color: Colors.muted },
  progressList: {
    marginHorizontal: Spacing.base, marginTop: Spacing.xl,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.lg, gap: Spacing.md,
  },
  progressItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  progressDone: { fontSize: 14, color: Colors.primary, fontWeight: '700', width: 20, textAlign: 'center' },
  progressPending: { width: 10, height: 10, borderRadius: 5, borderWidth: 1.5, borderColor: Colors.hairline },
  progressText: { ...Typography.bodySm, flex: 1 },
  tip: { paddingHorizontal: Spacing.base, marginTop: Spacing.lg },
  tipText: { ...Typography.bodySm, color: Colors.muted },
  spacer: { height: 40 },
});
