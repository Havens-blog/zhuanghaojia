import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../../src/theme/tokens';

interface StepItem {
  title: string;
  date: string;
  status: 'done' | 'active' | 'pending';
  badge?: string;
}

const STEPS: StepItem[] = [
  { title: '拆除工程', date: '3月18日 - 3月22日 · 已完成', status: 'done' },
  { title: '水电改造', date: '3月23日 - 4月2日 · 已验收', status: 'done', badge: '验收 4.8/5' },
  { title: '防水工程', date: '4月3日 - 4月6日 · 合格', status: 'done' },
  { title: '泥瓦工程', date: '4月7日 - 4月20日 · 进行中', status: 'active' },
  { title: '木工工程', date: '预计 4月21日 - 4月30日', status: 'pending' },
  { title: '油漆+安装收尾', date: '预计 5月1日 - 6月15日', status: 'pending' },
];

export default function ConstructionScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>施工进度</Text>
          <Pressable hitSlop={12} onPress={() => Alert.alert('通知', '暂无新通知')}>
            <Text style={styles.bell}>🔔</Text>
          </Pressable>
        </View>

        {/* Project card */}
        <View style={styles.projectCard}>
          <View style={styles.projectHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.projectTitle}>朝阳区 90㎡ 三居室改造</Text>
              <View style={styles.projectMeta}>
                <Text style={styles.metaText}>第28天 / 预计60天</Text>
                <Text style={styles.metaText}>项目经理：王工长</Text>
              </View>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>施工中</Text>
            </View>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '47%' }]} />
          </View>
          <View style={styles.progressMeta}>
            <Text style={styles.progressLabel}>进度 <Text style={{ fontWeight: '600' }}>47%</Text></Text>
            <Text style={styles.progressLabel}>预计完工 6月15日</Text>
          </View>
        </View>

        {/* Payment alert */}
        <View style={styles.alertCard}>
          <Text style={styles.alertIcon}>💰</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.alertTitle}>付款提醒</Text>
            <Text style={styles.alertText}>
              泥瓦工程验收通过后支付第三期款 ¥25,600（占比20%）
            </Text>
          </View>
          <Pressable style={{ justifyContent: 'center' }} onPress={() => router.push('/budget')}>
            <Text style={styles.alertArrow}>›</Text>
          </Pressable>
        </View>

        {/* Enterprise health */}
        <Pressable style={styles.healthBar} onPress={() => router.push('/enterprise')}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
            <Text style={{ fontSize: 12 }}>🟢</Text>
            <Text style={styles.healthText}>施工方"王工长团队"经营正常</Text>
          </View>
          <Text style={styles.healthLink}>详情 ›</Text>
        </Pressable>

        {/* Timeline */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>施工节点</Text>
        </View>
        <View style={styles.timeline}>
          {STEPS.map((step, i) => (
            <View key={step.title} style={styles.stepRow}>
              <View style={styles.stepLine}>
                <View style={[styles.dot, step.status === 'done' && styles.dotDone, step.status === 'active' && styles.dotActive]} />
                {i < STEPS.length - 1 && (
                  <View style={[styles.connector, (step.status === 'done' || step.status === 'active') && styles.connectorDone]} />
                )}
              </View>
              <View style={styles.stepContent}>
                <Text style={[styles.stepTitle, step.status === 'pending' && { color: Colors.muted }]}>
                  {step.title}
                </Text>
                <Text style={styles.stepDate}>{step.date}</Text>
                {step.badge && (
                  <View style={styles.stepBadge}>
                    <Text style={styles.stepBadgeText}>{step.badge}</Text>
                  </View>
                )}
                {step.status === 'active' && (
                  <Pressable style={styles.inspectBtn} onPress={() => router.push('/ai-inspection')}>
                    <Text style={styles.inspectBtnText}>📷 今日需验收厨卫贴砖</Text>
                  </Pressable>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* AI inspect CTA */}
        <Pressable style={styles.aiCard} onPress={() => router.push('/ai-inspection')}>
          <Text style={{ fontSize: 24 }}>🤖</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.aiTitle}>AI快速验收</Text>
            <Text style={styles.aiSub}>拍照上传，即时获取质量评估</Text>
          </View>
          <Text style={{ fontSize: 20, color: Colors.muted }}>›</Text>
        </Pressable>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const dotSize = 14;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingRight: Spacing.base,
  },
  headerTitle: { ...Typography.displayLg, color: Colors.ink },
  bell: { fontSize: 22 },
  projectCard: {
    marginHorizontal: Spacing.base, marginTop: Spacing.base,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.base,
  },
  projectHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm },
  projectTitle: { ...Typography.titleMd, color: Colors.ink },
  projectMeta: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.xs },
  metaText: { ...Typography.badge, color: Colors.muted },
  statusBadge: {
    backgroundColor: '#fff5eb', borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2,
  },
  statusText: { ...Typography.badge, color: '#e07912', fontWeight: '600' },
  progressBarBg: {
    height: 6, borderRadius: 3, backgroundColor: Colors.hairlineSoft,
    marginTop: Spacing.md,
  },
  progressBarFill: { height: 6, borderRadius: 3, backgroundColor: Colors.primary },
  progressMeta: {
    flexDirection: 'row', justifyContent: 'space-between',
    marginTop: Spacing.sm,
  },
  progressLabel: { ...Typography.badge, color: Colors.body },
  alertCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.base,
    backgroundColor: '#fffbe6', borderRadius: Rounded.md,
    padding: Spacing.md,
  },
  alertIcon: { fontSize: 20 },
  alertTitle: { ...Typography.caption, color: Colors.ink, fontWeight: '600' },
  alertText: { ...Typography.badge, color: Colors.body, marginTop: 2 },
  alertArrow: { fontSize: 20, color: Colors.muted },
  healthBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginHorizontal: Spacing.base, marginTop: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  healthText: { ...Typography.bodySm, color: Colors.body },
  healthLink: { ...Typography.bodySm, color: Colors.primary },
  sectionHeader: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  timeline: { paddingHorizontal: Spacing.base },
  stepRow: { flexDirection: 'row', gap: Spacing.md, minHeight: 60 },
  stepLine: { width: 20, alignItems: 'center' },
  dot: {
    width: dotSize, height: dotSize, borderRadius: dotSize / 2,
    borderWidth: 2, borderColor: Colors.hairline, backgroundColor: Colors.canvas,
  },
  dotDone: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  dotActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  connector: {
    width: 2, flex: 1, backgroundColor: Colors.hairlineSoft, marginTop: 2,
  },
  connectorDone: { backgroundColor: Colors.primary },
  stepContent: { flex: 1, paddingBottom: Spacing.lg },
  stepTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  stepDate: { ...Typography.badge, color: Colors.muted, marginTop: 2 },
  stepBadge: {
    backgroundColor: '#edfcf0', borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2, marginTop: Spacing.xs, alignSelf: 'flex-start',
  },
  stepBadgeText: { ...Typography.badge, color: '#008a05' },
  inspectBtn: {
    backgroundColor: '#fff0f3', borderRadius: Rounded.sm,
    paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs, marginTop: Spacing.xs, alignSelf: 'flex-start',
  },
  inspectBtnText: { ...Typography.badge, color: Colors.primary },
  aiCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.base,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.base,
  },
  aiTitle: { ...Typography.titleMd, color: Colors.ink, fontSize: 14 },
  aiSub: { ...Typography.badge, color: Colors.muted },
  spacer: { height: 24 },
});
