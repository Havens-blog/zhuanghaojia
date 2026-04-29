import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState, useEffect } from 'react';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { fetchCaseDetail, fetchSimilarCases } from '../src/lib/api-cases';
import type { Case, CaseListItem } from '../src/lib/api-types';

export default function CaseDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [caseData, setCaseData] = useState<Case | null>(null);
  const [similar, setSimilar] = useState<CaseListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const caseId = Number(id) || 1;
    Promise.all([
      fetchCaseDetail(caseId),
      fetchSimilarCases(caseId, 3),
    ]).then(([c, s]) => {
      setCaseData(c);
      setSimilar(s);
      setLoading(false);
    });
  }, [id]);

  if (loading || !caseData) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>案例详情</Text>
          <View style={{ width: 28 }} />
        </View>
        <ActivityIndicator style={{ marginTop: 64 }} color={Colors.primary} />
      </SafeAreaView>
    );
  }

  const totalCost = caseData.costs.reduce((s, c) => s + c.amount, 0);
  const contractLabel = caseData.contract_type === 'full' ? '全包' : caseData.contract_type === 'half' ? '半包' : '清包';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>案例详情</Text>
          <Pressable hitSlop={12} onPress={() => Alert.alert('分享', '案例分享功能开发中')}>
            <Text style={styles.shareBtn}>↗</Text>
          </Pressable>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroGradient}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>{caseData.style}</Text>
            </View>
            <Text style={styles.heroTitle}>{caseData.title}</Text>
          </View>
        </View>

        <View style={styles.authorRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{(caseData.author_name || '业主')[0]}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.authorName}>{caseData.author_name || '业主'}</Text>
            <Text style={styles.authorMeta}>{caseData.district}区 · 工期{caseData.duration_days}天</Text>
          </View>
          <Text style={styles.authorRating}>⭐ {caseData.rating?.toFixed(2) ?? '-'}</Text>
        </View>

        <View style={styles.statsRow}>
          {[
            { num: `${caseData.area}㎡`, label: '建筑面积' },
            { num: `${(caseData.total_cost / 10000).toFixed(1)}万`, label: `${contractLabel}总价` },
            { num: `${Math.round(caseData.total_cost / caseData.area)}`, label: '元/㎡' },
            { num: `${caseData.duration_days}天`, label: '施工工期' },
          ].map((s) => (
            <View key={s.label} style={styles.statItem}>
              <Text style={styles.statNum}>{s.num}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>真实花费明细</Text>
        </View>
        {caseData.costs.map((item) => (
          <View key={item.id} style={styles.costRow}>
            <Text style={styles.costName}>{item.category}</Text>
            <View style={styles.costBarWrap}>
              <View style={[styles.costBar, { width: `${Math.round(item.amount / totalCost * 100)}%` }]} />
            </View>
            <Text style={styles.costAmount}>¥{item.amount.toLocaleString()}</Text>
          </View>
        ))}
        <Text style={styles.dataHint}>
          {caseData.is_verified ? '✓ 花费数据已验证' : '数据未经验证，仅供参考'}
        </Text>

        {similar.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>同户型案例</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.similarScroll}>
              {similar.map((c) => (
                <Pressable key={c.id} style={styles.similarCard} onPress={() => router.push({ pathname: '/case-detail', params: { id: c.id } })}>
                  <View style={[styles.similarImg, { backgroundColor: '#f4f4f4' }]}>
                    <Text style={{ fontSize: 24 }}>🏠</Text>
                  </View>
                  <View style={{ padding: Spacing.sm }}>
                    <View style={styles.similarBadge}>
                      <Text style={styles.similarBadgeText}>{c.style}</Text>
                    </View>
                    <Text style={styles.similarTitle}>{c.title}</Text>
                    <Text style={styles.similarPrice}>{(c.total_cost / 10000).toFixed(1)}万</Text>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </>
        )}

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  navBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingVertical: Spacing.md },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  shareBtn: { fontSize: 22, color: Colors.muted },
  hero: { marginHorizontal: Spacing.base, borderRadius: Rounded.md, overflow: 'hidden' },
  heroGradient: { height: 160, backgroundColor: '#f8e8e0', padding: Spacing.lg, justifyContent: 'flex-end' },
  heroBadge: { backgroundColor: Colors.canvas, borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2, alignSelf: 'flex-start' },
  heroBadgeText: { ...Typography.badge, color: Colors.ink },
  heroTitle: { ...Typography.displayLg, color: Colors.ink, marginTop: Spacing.sm },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingHorizontal: Spacing.base, paddingVertical: Spacing.lg },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  avatarText: { ...Typography.bodySm, color: Colors.onPrimary, fontWeight: '600' },
  authorName: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  authorMeta: { ...Typography.badge, color: Colors.muted },
  authorRating: { ...Typography.bodySm, color: Colors.ink },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: Spacing.base, paddingBottom: Spacing.lg },
  statItem: { alignItems: 'center', gap: 2 },
  statNum: { ...Typography.titleMd, color: Colors.ink, fontSize: 15 },
  statLabel: { ...Typography.badge, color: Colors.muted },
  divider: { height: 1, backgroundColor: Colors.hairlineSoft, marginHorizontal: Spacing.base },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  costRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingHorizontal: Spacing.base, paddingVertical: Spacing.xs },
  costName: { ...Typography.bodySm, color: Colors.body, width: 64 },
  costBarWrap: { flex: 1, height: 8, borderRadius: 4, backgroundColor: Colors.hairlineSoft },
  costBar: { height: 8, borderRadius: 4, backgroundColor: Colors.primary },
  costAmount: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500', width: 72, textAlign: 'right' },
  dataHint: { ...Typography.badge, color: '#008a05', paddingHorizontal: Spacing.base, marginTop: Spacing.md },
  similarScroll: { paddingHorizontal: Spacing.base, gap: Spacing.base },
  similarCard: { width: 180, backgroundColor: Colors.canvas, borderRadius: Rounded.md, overflow: 'hidden', borderWidth: 1, borderColor: Colors.hairlineSoft },
  similarImg: { height: 80, justifyContent: 'center', alignItems: 'center' },
  similarBadge: { backgroundColor: Colors.canvas, borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 1, alignSelf: 'flex-start' },
  similarBadgeText: { ...Typography.badge, color: Colors.ink },
  similarTitle: { ...Typography.badge, color: Colors.ink, fontWeight: '500', marginTop: 2 },
  similarPrice: { ...Typography.badge, color: Colors.ink, fontWeight: '600' },
  spacer: { height: 40 },
});
