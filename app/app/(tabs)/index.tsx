import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded, Shadows } from '../../src/theme/tokens';
import { PositiveBanner } from '../../src/components/home/positive-banner';
import { ProUpgradeBar } from '../../src/components/home/pro-upgrade-bar';
import { SectionHeader } from '../../src/components/shared/section-header';

const QUICK_TOOLS = [
  { key: 'quote', icon: '📋', label: '报价审核', color: '#ff385c' },
  { key: 'inspect', icon: '📷', label: '施工验收', color: '#0064e0' },
  { key: 'material', icon: '💰', label: '材料比价', color: '#008a05' },
  { key: 'contract', icon: '📊', label: '合同审查', color: '#7c3aed', pro: true },
  { key: 'enterprise', icon: '🏢', label: '装企查询', color: '#e07912' },
] as const;

interface CaseCard {
  id: string;
  style: string;
  title: string;
  rating: string;
  reviews: string;
  price: string;
  gradient: [string, string];
}

const CASES: CaseCard[] = [
  {
    id: '1', style: '现代简约', title: '朝阳区 90㎡ 三居室',
    rating: '4.92', reviews: '128条评价', price: '12.8万',
    gradient: ['#f8e8e0', '#e8d5c4'],
  },
  {
    id: '2', style: '日式原木', title: '海淀区 75㎡ 二居室',
    rating: '4.87', reviews: '96条评价', price: '9.6万',
    gradient: ['#e8f0e4', '#d4e4cc'],
  },
  {
    id: '3', style: '轻奢', title: '望京 89㎡ 三居室',
    rating: '4.91', reviews: '156条评价', price: '15.2万',
    gradient: ['#e8e4f0', '#d4c8e0'],
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[0]}>
        {/* App Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <Text style={styles.logoIcon}>🏠</Text>
            <Text style={styles.logoText}>装好家</Text>
          </View>
          <Pressable hitSlop={12}>
            <Text style={styles.bell}>🔔</Text>
          </Pressable>
        </View>

        {/* Hero render entry */}
        <View style={styles.heroEntry}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>✨ AI 生成</Text>
          </View>
          <Text style={styles.heroTitle}>看看你家装修后长什么样</Text>
          <Text style={styles.heroSub}>拍一张房间照片，AI秒出多套风格效果图</Text>

          <View style={styles.heroInputs}>
            <Pressable
              style={styles.heroUpload}
              onPress={() => router.push('/render-upload')}
            >
              <Text style={styles.heroUploadIcon}>📷</Text>
              <Text style={styles.heroUploadText}>拍照 / 上传房间照片</Text>
            </Pressable>
            <Pressable
              style={styles.heroGo}
              onPress={() => router.push('/render-upload')}
            >
              <Text style={styles.heroGoText}>立即生成 ›</Text>
            </Pressable>
          </View>

          {/* Before/After examples */}
          <View style={styles.examples}>
            <View style={styles.exItem}>
              <View style={[styles.exImg, { backgroundColor: '#f8e8e0' }]} />
              <Text style={styles.exLabel}>改造前</Text>
            </View>
            <Text style={styles.exArrow}>➞</Text>
            <View style={styles.exItem}>
              <View style={[styles.exImg, { backgroundColor: '#e8f0e4' }]} />
              <Text style={styles.exLabel}>现代简约</Text>
            </View>
            <View style={styles.exItem}>
              <View style={[styles.exImg, { backgroundColor: '#f0e8d8' }]} />
              <Text style={styles.exLabel}>日式原木</Text>
            </View>
            <View style={styles.exItem}>
              <View style={[styles.exImg, { backgroundColor: '#e8e4f0' }]} />
              <Text style={styles.exLabel}>轻奢</Text>
            </View>
          </View>
        </View>

        <PositiveBanner />

        {/* Quick tools */}
        <SectionHeader title="AI 防坑工具" />
        <View style={styles.toolsRow}>
          {QUICK_TOOLS.map((tool) => (
            <Pressable key={tool.key} style={styles.toolBtn}>
              <View style={[styles.toolIcon, { backgroundColor: `${tool.color}12` }]}>
                <Text style={{ fontSize: 18 }}>{tool.icon}</Text>
              </View>
              <Text style={styles.toolLabel}>{tool.label}</Text>
              {tool.pro && <Text style={styles.proMini}>PRO</Text>}
            </Pressable>
          ))}
        </View>

        {/* Case cards */}
        <SectionHeader title="热门案例" actionText="查看全部 ›" />
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.caseScroll}
        >
          {CASES.map((c) => (
            <Pressable key={c.id} style={styles.caseCard}>
              <View style={[styles.caseImg, { backgroundColor: c.gradient[0] }]}>
                <Text style={{ fontSize: 28 }}>🏠</Text>
                <View style={styles.caseBadge}>
                  <Text style={styles.caseBadgeText}>{c.style}</Text>
                </View>
              </View>
              <View style={styles.caseBody}>
                <Text style={styles.caseTitle}>{c.title}</Text>
                <View style={styles.caseMeta}>
                  <Text style={styles.caseRating}>⭐ {c.rating}</Text>
                  <Text style={styles.caseReviews}>{c.reviews}</Text>
                </View>
                <Text style={styles.casePrice}>{c.price} 全包</Text>
                <Text style={styles.caseAction}>生成我家同款 ›</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <ProUpgradeBar />
        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    backgroundColor: Colors.canvas,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  logoIcon: { fontSize: 24 },
  logoText: { ...Typography.displaySm, color: Colors.ink, fontSize: 22 },
  bell: { fontSize: 22 },
  heroEntry: {
    marginHorizontal: Spacing.base, marginTop: Spacing.sm,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.lg,
  },
  heroBadge: {
    backgroundColor: '#fff0f3', borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 3,
    alignSelf: 'flex-start', marginBottom: Spacing.sm,
  },
  heroBadgeText: { ...Typography.badge, color: Colors.primary, fontWeight: '600' },
  heroTitle: { ...Typography.titleMd, color: Colors.ink, fontSize: 18 },
  heroSub: { ...Typography.bodySm, color: Colors.muted, marginTop: Spacing.xs },
  heroInputs: {
    flexDirection: 'row', gap: Spacing.sm,
    marginTop: Spacing.base,
  },
  heroUpload: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    backgroundColor: Colors.canvas, borderRadius: Rounded.md,
    borderWidth: 1, borderColor: Colors.hairline,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.md,
  },
  heroUploadIcon: { fontSize: 18 },
  heroUploadText: { ...Typography.bodySm, color: Colors.muted },
  heroGo: {
    backgroundColor: Colors.primary, borderRadius: Rounded.md,
    paddingHorizontal: Spacing.lg, justifyContent: 'center',
  },
  heroGoText: { ...Typography.buttonSm, color: Colors.onPrimary },
  examples: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: Spacing.sm, marginTop: Spacing.lg,
  },
  exItem: { alignItems: 'center', gap: 4 },
  exImg: { width: 56, height: 40, borderRadius: Rounded.sm },
  exLabel: { ...Typography.badge, color: Colors.muted, fontSize: 10 },
  exArrow: { color: Colors.primary, fontSize: 14 },
  toolsRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
  },
  toolBtn: { alignItems: 'center', gap: Spacing.xxs, width: 60 },
  toolIcon: {
    width: 44, height: 44, borderRadius: Rounded.md,
    justifyContent: 'center', alignItems: 'center',
  },
  toolLabel: { ...Typography.badge, color: Colors.body },
  proMini: {
    position: 'absolute', top: -2, right: 0,
    ...Typography.badge, color: Colors.proColor, fontSize: 8, fontWeight: '700',
  },
  caseScroll: { paddingHorizontal: Spacing.base, gap: Spacing.base },
  caseCard: {
    width: 240, backgroundColor: Colors.canvas,
    borderRadius: Rounded.md, overflow: 'hidden',
    borderWidth: 1, borderColor: Colors.hairlineSoft,
  },
  caseImg: {
    height: 110, justifyContent: 'center', alignItems: 'center',
  },
  caseBadge: {
    position: 'absolute', top: Spacing.sm, left: Spacing.sm,
    backgroundColor: Colors.canvas, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2,
  },
  caseBadgeText: { ...Typography.badge, color: Colors.ink },
  caseBody: { padding: Spacing.md, gap: 3 },
  caseTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  caseMeta: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' },
  caseRating: { ...Typography.badge, color: Colors.ink },
  caseReviews: { ...Typography.badge, color: Colors.muted },
  casePrice: { ...Typography.titleMd, color: Colors.ink, fontSize: 14 },
  caseAction: { ...Typography.badge, color: Colors.primary, marginTop: 2 },
  spacer: { height: 24 },
});
