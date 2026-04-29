import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

const COSTS = [
  { name: '水电改造', pct: 18, amount: '¥18,500' },
  { name: '瓷砖地板', pct: 22, amount: '¥22,000' },
  { name: '全屋定制', pct: 25, amount: '¥28,000' },
  { name: '墙面工程', pct: 12, amount: '¥12,500' },
  { name: '厨卫洁具', pct: 15, amount: '¥15,000' },
  { name: '灯具五金', pct: 8, amount: '¥8,000' },
];

const SIMILAR = [
  { style: '轻奢', title: '望京 89㎡ 三居室', price: '15.2万', color1: '#e8e4f0', color2: '#d4c8e0' },
  { style: '北欧', title: '酒仙桥 92㎡ 三居室', price: '11.5万', color1: '#e4eef0', color2: '#c8dde0' },
];

export default function CaseDetailScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        {/* Nav */}
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>案例详情</Text>
          <Pressable hitSlop={12} onPress={() => Alert.alert('分享', '案例分享功能开发中')}>
            <Text style={styles.shareBtn}>↗</Text>
          </Pressable>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroGradient}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>现代简约</Text>
            </View>
            <Text style={styles.heroTitle}>朝阳区 90㎡ 三居室改造</Text>
          </View>
        </View>

        {/* Author */}
        <View style={styles.authorRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>林</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.authorName}>林女士</Text>
            <Text style={styles.authorMeta}>朝阳区望京 · 2025年12月完工</Text>
          </View>
          <Text style={styles.authorRating}>⭐ 4.92</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { num: '90㎡', label: '建筑面积' },
            { num: '12.8万', label: '全包总价' },
            { num: '1,422', label: '元/㎡' },
            { num: '58天', label: '施工工期' },
          ].map((s) => (
            <View key={s.label} style={styles.statItem}>
              <Text style={styles.statNum}>{s.num}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.divider} />

        {/* Cost breakdown */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>真实花费明细</Text>
        </View>
        {COSTS.map((item) => (
          <View key={item.name} style={styles.costRow}>
            <Text style={styles.costName}>{item.name}</Text>
            <View style={styles.costBarWrap}>
              <View style={[styles.costBar, { width: `${item.pct}%` }]} />
            </View>
            <Text style={styles.costAmount}>{item.amount}</Text>
          </View>
        ))}
        <Text style={styles.dataHint}>✓ 花费数据已由业主提供合同/转账截图验证 · 样本量 1份</Text>

        {/* Similar cases */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>同户型案例</Text>
          <Pressable onPress={() => Alert.alert('提示', '更多案例即将上线')}>
            <Text style={styles.sectionAction}>更多 ›</Text>
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.similarScroll}>
          {SIMILAR.map((c, i) => (
            <View key={i} style={styles.similarCard}>
              <View style={[styles.similarImg, { backgroundColor: c.color1 }]}>
                <Text style={{ fontSize: 24 }}>🏠</Text>
              </View>
              <View style={{ padding: Spacing.sm }}>
                <View style={styles.similarBadge}>
                  <Text style={styles.similarBadgeText}>{c.style}</Text>
                </View>
                <Text style={styles.similarTitle}>{c.title}</Text>
                <Text style={styles.similarPrice}>{c.price}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Pro card */}
        <Pressable style={styles.proCard} onPress={() => router.push('/login')}>
          <View style={styles.proTag}>
            <Text style={styles.proTagText}>PRO</Text>
          </View>
          <Text style={styles.proText}>查看所有同户型案例的完整花费明细</Text>
          <Text style={styles.proArrow}>›</Text>
        </Pressable>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  navBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  shareBtn: { fontSize: 22, color: Colors.muted },
  hero: { marginHorizontal: Spacing.base, borderRadius: Rounded.md, overflow: 'hidden' },
  heroGradient: {
    height: 160, backgroundColor: '#f8e8e0',
    padding: Spacing.lg, justifyContent: 'flex-end',
  },
  heroBadge: {
    backgroundColor: Colors.canvas, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2, alignSelf: 'flex-start',
  },
  heroBadgeText: { ...Typography.badge, color: Colors.ink },
  heroTitle: { ...Typography.displayLg, color: Colors.ink, marginTop: Spacing.sm },
  authorRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.lg,
  },
  avatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { ...Typography.bodySm, color: Colors.onPrimary, fontWeight: '600' },
  authorName: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  authorMeta: { ...Typography.badge, color: Colors.muted },
  authorRating: { ...Typography.bodySm, color: Colors.ink },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    paddingHorizontal: Spacing.base, paddingBottom: Spacing.lg,
  },
  statItem: { alignItems: 'center', gap: 2 },
  statNum: { ...Typography.titleMd, color: Colors.ink, fontSize: 15 },
  statLabel: { ...Typography.badge, color: Colors.muted },
  divider: { height: 1, backgroundColor: Colors.hairlineSoft, marginHorizontal: Spacing.base },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm,
  },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  sectionAction: { ...Typography.bodySm, color: Colors.muted },
  costRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.xs,
  },
  costName: { ...Typography.bodySm, color: Colors.body, width: 64 },
  costBarWrap: {
    flex: 1, height: 8, borderRadius: 4,
    backgroundColor: Colors.hairlineSoft,
  },
  costBar: { height: 8, borderRadius: 4, backgroundColor: Colors.primary },
  costAmount: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500', width: 64, textAlign: 'right' },
  dataHint: { ...Typography.badge, color: '#008a05', paddingHorizontal: Spacing.base, marginTop: Spacing.md },
  similarScroll: { paddingHorizontal: Spacing.base, gap: Spacing.base },
  similarCard: {
    width: 180, backgroundColor: Colors.canvas,
    borderRadius: Rounded.md, overflow: 'hidden',
    borderWidth: 1, borderColor: Colors.hairlineSoft,
  },
  similarImg: { height: 80, justifyContent: 'center', alignItems: 'center' },
  similarBadge: {
    backgroundColor: Colors.canvas, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 1, alignSelf: 'flex-start',
  },
  similarBadgeText: { ...Typography.badge, color: Colors.ink },
  similarTitle: { ...Typography.badge, color: Colors.ink, fontWeight: '500', marginTop: 2 },
  similarPrice: { ...Typography.badge, color: Colors.ink, fontWeight: '600' },
  proCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: '#f3eeff', borderRadius: Rounded.md, padding: Spacing.md,
  },
  proTag: { backgroundColor: Colors.proColor, borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  proTagText: { ...Typography.badge, color: Colors.onPrimary, fontWeight: '700' },
  proText: { ...Typography.bodySm, color: Colors.body, flex: 1 },
  proArrow: { fontSize: 20, color: Colors.muted },
  spacer: { height: 40 },
});
