import { View, Text, Pressable, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { Colors, Typography, Spacing, Rounded, Shadows } from '../../src/theme/tokens';
import { PositiveBanner } from '../../src/components/home/positive-banner';
import { ProUpgradeBar } from '../../src/components/home/pro-upgrade-bar';
import { SectionHeader } from '../../src/components/shared/section-header';
import { fetchCases } from '../../src/lib/api-cases';
import type { CaseListItem } from '../../src/lib/api-types';

const QUICK_TOOLS = [
  { key: 'quote', icon: '📋', label: '报价审核', route: '/quote-upload' as const },
  { key: 'inspect', icon: '📷', label: '施工验收', route: '/ai-inspection' as const },
  { key: 'material', icon: '💰', label: '材料比价', route: '/material-search' as const },
  { key: 'contract', icon: '📊', label: '合同审查', route: '/contract-upload' as const, pro: true },
  { key: 'enterprise', icon: '🏢', label: '装企查询', route: '/enterprise' as const },
] as const;

const STYLE_COLORS: Record<string, string> = {
  '现代简约': '#f8e8e0', '日式原木': '#e8f0e4', '新中式': '#f0e8d8',
  '轻奢': '#e8e4f0', '北欧': '#e4eef0', '法式': '#f0ece4',
  '工业风': '#e8e4e0', '极简白': '#f4f4f4',
};

export default function HomeScreen() {
  const router = useRouter();
  const [cases, setCases] = useState<CaseListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCases({ limit: 5 }).then((res) => {
      setCases(res.items);
      setLoading(false);
    });
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[0]}>
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <Text style={styles.logoIcon}>🏠</Text>
            <Text style={styles.logoText}>装好家</Text>
          </View>
          <Pressable hitSlop={12} onPress={() => router.push('/login')}>
            <Text style={styles.bell}>🔔</Text>
          </Pressable>
        </View>

        <View style={styles.heroEntry}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>✨ AI 生成</Text>
          </View>
          <Text style={styles.heroTitle}>看看你家装修后长什么样</Text>
          <Text style={styles.heroSub}>拍一张房间照片，AI秒出多套风格效果图</Text>
          <View style={styles.heroInputs}>
            <Pressable style={styles.heroUpload} onPress={() => router.push('/render-upload')}>
              <Text style={styles.heroUploadIcon}>📷</Text>
              <Text style={styles.heroUploadText}>拍照 / 上传房间照片</Text>
            </Pressable>
            <Pressable style={styles.heroGo} onPress={() => router.push('/render-upload')}>
              <Text style={styles.heroGoText}>立即生成 ›</Text>
            </Pressable>
          </View>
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

        <SectionHeader title="AI 防坑工具" />
        <View style={styles.toolsRow}>
          {QUICK_TOOLS.map((tool) => (
            <Pressable key={tool.key} style={styles.toolBtn} onPress={() => router.push(tool.route)}>
              <View style={[styles.toolIcon, { backgroundColor: `${Colors.primary}12` }]}>
                <Text style={{ fontSize: 18 }}>{tool.icon}</Text>
              </View>
              <Text style={styles.toolLabel}>{tool.label}</Text>
              {tool.pro && <Text style={styles.proMini}>PRO</Text>}
            </Pressable>
          ))}
        </View>

        <SectionHeader title="热门案例" actionText="查看全部 ›" />
        {loading ? (
          <ActivityIndicator style={{ marginVertical: 32 }} color={Colors.primary} />
        ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.caseScroll}>
          {cases.map((c) => {
            const color = STYLE_COLORS[c.style] || '#f4f4f4';
            return (
            <Pressable key={c.id} style={styles.caseCard} onPress={() => router.push({ pathname: '/case-detail', params: { id: c.id } })}>
              <View style={[styles.caseImg, { backgroundColor: color }]}>
                <Text style={{ fontSize: 28 }}>🏠</Text>
                <View style={styles.caseStyleBadge}>
                  <Text style={styles.caseStyleText}>{c.style}</Text>
                </View>
              </View>
              <View style={styles.caseBody}>
                <Text style={styles.caseTitle}>{c.title}</Text>
                <Text style={styles.caseRating}>⭐ {c.rating?.toFixed(2) ?? '-'}</Text>
                <Text style={styles.casePrice}>{(c.total_cost / 10000).toFixed(1)}万 {c.contract_type === 'full' ? '全包' : '半包'}</Text>
                <Text style={styles.caseAction}>生成我家同款 ›</Text>
              </View>
            </Pressable>
            );
          })}
        </ScrollView>
        )}

        <ProUpgradeBar />
        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingVertical: Spacing.md, backgroundColor: Colors.canvas },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  logoIcon: { fontSize: 24 },
  logoText: { ...Typography.displaySm, color: Colors.ink, fontSize: 22 },
  bell: { fontSize: 22 },
  heroEntry: { marginHorizontal: Spacing.base, marginTop: Spacing.sm, backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md, padding: Spacing.lg },
  heroBadge: { backgroundColor: '#fff0f3', borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 3, alignSelf: 'flex-start', marginBottom: Spacing.sm },
  heroBadgeText: { ...Typography.badge, color: Colors.primary, fontWeight: '600' },
  heroTitle: { ...Typography.titleMd, color: Colors.ink, fontSize: 18 },
  heroSub: { ...Typography.bodySm, color: Colors.muted, marginTop: Spacing.xs },
  heroInputs: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.base },
  heroUpload: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, backgroundColor: Colors.canvas, borderRadius: Rounded.md, borderWidth: 1, borderColor: Colors.hairline, paddingHorizontal: Spacing.md, paddingVertical: Spacing.md },
  heroUploadIcon: { fontSize: 18 },
  heroUploadText: { ...Typography.bodySm, color: Colors.muted },
  heroGo: { backgroundColor: Colors.primary, borderRadius: Rounded.md, paddingHorizontal: Spacing.lg, justifyContent: 'center' },
  heroGoText: { ...Typography.buttonSm, color: Colors.onPrimary },
  examples: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, marginTop: Spacing.lg },
  exItem: { alignItems: 'center', gap: 4 },
  exImg: { width: 56, height: 40, borderRadius: Rounded.sm },
  exLabel: { ...Typography.badge, color: Colors.muted, fontSize: 10 },
  exArrow: { color: Colors.primary, fontSize: 14 },
  toolsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: Spacing.base },
  toolBtn: { alignItems: 'center', gap: Spacing.xxs, width: 60 },
  toolIcon: { width: 44, height: 44, borderRadius: Rounded.md, justifyContent: 'center', alignItems: 'center' },
  toolLabel: { ...Typography.badge, color: Colors.body },
  proMini: { position: 'absolute', top: -2, right: 0, ...Typography.badge, color: Colors.proColor, fontSize: 8, fontWeight: '700' },
  caseScroll: { paddingHorizontal: Spacing.base, gap: Spacing.base },
  caseCard: { width: 240, backgroundColor: Colors.canvas, borderRadius: Rounded.md, overflow: 'hidden', borderWidth: 1, borderColor: Colors.hairlineSoft },
  caseImg: { height: 110, justifyContent: 'center', alignItems: 'center' },
  caseStyleBadge: { position: 'absolute', top: Spacing.sm, left: Spacing.sm, backgroundColor: Colors.canvas, borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  caseStyleText: { ...Typography.badge, color: Colors.ink },
  caseBody: { padding: Spacing.md, gap: 3 },
  caseTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  caseRating: { ...Typography.badge, color: Colors.ink },
  casePrice: { ...Typography.titleMd, color: Colors.ink, fontSize: 14 },
  caseAction: { ...Typography.badge, color: Colors.primary, marginTop: 2 },
  spacer: { height: 24 },
});
