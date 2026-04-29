import { useEffect, useState } from 'react';
import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { fetchContractReview } from '../src/lib/api-contracts';
import type { ContractReview } from '../src/lib/api-types';

interface RiskItem {
  title: string;
  desc: string;
  tag: string;
  color: string;
}

function parseRiskItems(raw: string | null): RiskItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item: Record<string, string>) => ({
      title: item.title ?? '未知风险',
      desc: item.description ?? item.desc ?? '',
      tag: item.tag ?? '风险条款',
      color: item.color ?? (item.tag === '保障缺失' ? '#e07912' : '#ff385c'),
    }));
  } catch { return []; }
}

function scoreLabel(score: number) {
  if (score >= 80) return '合同安全度 · 风险较低';
  if (score >= 50) return '合同安全度 · 需注意';
  return '合同安全度 · 风险较高';
}

export default function ContractResultScreen() {
  const router = useRouter();
  const { review_id } = useLocalSearchParams<{ review_id?: string }>();
  const [review, setReview] = useState<ContractReview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!review_id) { setLoading(false); return; }
    fetchContractReview(Number(review_id)).then((data) => {
      setReview(data);
    }).finally(() => setLoading(false));
  }, [review_id]);

  const risks = parseRiskItems(review?.risk_items ?? null);
  const safetyScore = review?.safety_score ?? 0;
  const unfairCount = review?.unfair_clause_count ?? 0;
  const missingCount = review?.missing_guarantee_count ?? 0;

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>正在加载审查结果…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>审查结果</Text>
        </View>

        {/* Safety score */}
        <View style={styles.scoreCard}>
          <Text style={styles.scoreNum}>{safetyScore}</Text>
          <Text style={styles.scoreUnit}>/100</Text>
          <Text style={styles.scoreLabel}>{scoreLabel(safetyScore)}</Text>
          <Text style={styles.scoreSummary}>
            发现 <Text style={styles.bold}>{unfairCount}条霸王条款</Text> · <Text style={styles.bold}>{missingCount}项保障缺失</Text> · 建议修改后再签
          </Text>
        </View>

        {/* Risk items */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>⚠ 风险条款</Text>
        </View>
        {risks.length > 0 ? (
          <View style={styles.issuesCard}>
            {risks.map((item, i) => (
              <View key={i} style={[styles.issueItem, i > 0 && styles.issueBorder]}>
                <Text style={[styles.issueIcon, { color: item.color }]}>⚠</Text>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.issueTitle}>{item.title}</Text>
                  <Text style={styles.issueDesc}>{item.desc}</Text>
                </View>
                <View style={[styles.issueTag, { backgroundColor: `${item.color}12` }]}>
                  <Text style={[styles.issueTagText, { color: item.color }]}>{item.tag}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>暂无风险数据</Text>
          </View>
        )}

        {/* Actions */}
        <View style={styles.actionRow}>
          <Pressable style={styles.secondaryBtn} onPress={() => Alert.alert('分享', '合同审查结果分享功能开发中')}>
            <Text style={styles.secondaryBtnText}>分享给律师</Text>
          </Pressable>
          <Pressable style={styles.primaryBtn} onPress={() => Alert.alert('修改建议', 'AI修改建议生成中')}>
            <Text style={styles.primaryBtnText}>生成修改建议</Text>
          </Pressable>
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
  scoreCard: {
    marginHorizontal: Spacing.base, alignItems: 'center',
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.xl,
  },
  scoreNum: { ...Typography.displayXl, color: '#ff385c', fontSize: 56, fontWeight: '700' },
  scoreUnit: { ...Typography.titleMd, color: Colors.muted, marginTop: -8 },
  scoreLabel: { ...Typography.bodySm, color: Colors.body, marginTop: Spacing.xs },
  scoreSummary: { ...Typography.bodySm, color: Colors.body, textAlign: 'center', marginTop: Spacing.md, lineHeight: 20 },
  bold: { fontWeight: '600', color: Colors.ink },
  sectionHeader: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  issuesCard: {
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.canvas, borderRadius: Rounded.md,
    borderWidth: 1, borderColor: Colors.hairlineSoft, overflow: 'hidden',
  },
  issueItem: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, padding: Spacing.base,
  },
  issueBorder: { borderTopWidth: 1, borderTopColor: Colors.hairlineSoft },
  issueIcon: { fontSize: 16, marginTop: 2 },
  issueTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  issueDesc: { ...Typography.badge, color: Colors.muted, lineHeight: 16 },
  issueTag: { borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  issueTagText: { ...Typography.badge, fontWeight: '600' },
  actionRow: {
    flexDirection: 'row', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.xl,
  },
  secondaryBtn: {
    flex: 1, backgroundColor: Colors.canvas, borderRadius: Rounded.sm,
    borderWidth: 1, borderColor: Colors.ink,
    paddingVertical: Spacing.md, alignItems: 'center',
  },
  secondaryBtnText: { ...Typography.buttonSm, color: Colors.ink },
  primaryBtn: {
    flex: 1, backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingVertical: Spacing.md, alignItems: 'center',
  },
  primaryBtnText: { ...Typography.buttonSm, color: Colors.onPrimary },
  loadingWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: Spacing.md },
  loadingText: { ...Typography.bodySm, color: Colors.muted },
  emptyCard: {
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.xl, alignItems: 'center',
  },
  emptyText: { ...Typography.bodySm, color: Colors.muted },
  spacer: { height: 40 },
});
