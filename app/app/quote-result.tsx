import { useState, useEffect } from 'react';
import {
  View, Text, Pressable, ScrollView, ActivityIndicator, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { fetchQuoteReview } from '../src/lib/api-quotes';
import type { QuoteReview } from '../src/lib/api-types';
import { deriveReviewData } from './quote-result.helpers';

export default function QuoteResultScreen() {
  const router = useRouter();
  const { review_id } = useLocalSearchParams<{ review_id?: string }>();
  const [review, setReview] = useState<QuoteReview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!review_id) { setLoading(false); return; }
    let ignore = false;
    fetchQuoteReview(Number(review_id)).then((data) => {
      if (!ignore && data) setReview(data);
      if (!ignore) setLoading(false);
    });
    return () => { ignore = true; };
  }, [review_id]);

  const { issues, score, scoreColor } = deriveReviewData(review);

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>加载审核结果...</Text>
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
          <Text style={styles.navTitle}>审核结果</Text>
          <Pressable hitSlop={12} onPress={() => Alert.alert('分享', '审核报告分享功能开发中')}>
            <Text style={styles.shareBtn}>↗</Text>
          </Pressable>
        </View>

        {/* Health score */}
        <View style={styles.scoreCard}>
          <Text style={[styles.scoreNum, { color: scoreColor }]}>{score}</Text>
          <Text style={styles.scoreUnit}>/100</Text>
          <Text style={styles.scoreLabel}>报价健康度 · 建议优化</Text>
          {review?.suggested_total != null && (
            <View style={styles.scoreSummary}>
              <Text style={styles.summaryText}>
                建议预算 <Text style={styles.bold}>¥{review.suggested_total.toLocaleString()}</Text>
              </Text>
              {review.savings_estimate != null && (
                <Text style={styles.savings}>优化后可节省约 ¥{review.savings_estimate.toLocaleString()}</Text>
              )}
            </View>
          )}
        </View>

        {/* Issues */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {issues.length > 0 ? `⚠ 发现 ${issues.length} 个问题` : '✓ 未发现问题'}
          </Text>
        </View>
        <View style={styles.issuesCard}>
          {issues.map((item, i) => (
            <View key={i} style={[styles.issueItem, i > 0 && styles.issueBorder]}>
              <Text style={[styles.issueIcon, { color: item.tagColor }]}>{item.icon}</Text>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.issueTitle}>{item.title}</Text>
                <Text style={styles.issueDesc}>{item.desc}</Text>
              </View>
              <View style={[styles.issueTag, { backgroundColor: `${item.tagColor}12` }]}>
                <Text style={[styles.issueTagText, { color: item.tagColor }]}>{item.tag}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Pro card */}
        <Pressable style={styles.proCard} onPress={() => router.push('/login')}>
          <View style={styles.proBadge}>
            <Text style={styles.proBadgeText}>PRO</Text>
          </View>
          <Text style={styles.proText}>查看详细对比分析和谈判要点</Text>
          <Text style={styles.proArrow}>›</Text>
        </Pressable>

        {/* Actions */}
        <View style={styles.actionRow}>
          <Pressable style={styles.actionBtn} onPress={() => Alert.alert('分享', '分享到群功能开发中')}>
            <Text style={styles.actionBtnText}>分享到群</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={() => Alert.alert('谈判要点', 'AI谈判要点生成中')}>
            <Text style={styles.actionBtnText}>谈判要点</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={() => router.push('/quote-compare')}>
            <Text style={styles.actionBtnText}>对比报价</Text>
          </Pressable>
        </View>

        <Pressable style={styles.primaryBtn} onPress={() => Alert.alert('导出', '审核报告导出功能开发中')}>
          <Text style={styles.primaryBtnText}>导出审核报告</Text>
        </Pressable>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  loadingWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: Spacing.md },
  loadingText: { ...Typography.bodySm, color: Colors.muted },
  navBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  shareBtn: { fontSize: 22, color: Colors.muted },
  scoreCard: {
    marginHorizontal: Spacing.base, alignItems: 'center',
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.xl,
  },
  scoreNum: { ...Typography.displayXl, fontSize: 56, fontWeight: '700' },
  scoreUnit: { ...Typography.titleMd, color: Colors.muted, marginTop: -8 },
  scoreLabel: { ...Typography.bodySm, color: Colors.body, marginTop: Spacing.xs },
  scoreSummary: { alignItems: 'center', marginTop: Spacing.md, gap: 4 },
  summaryText: { ...Typography.bodySm, color: Colors.body, textAlign: 'center' },
  bold: { fontWeight: '600', color: Colors.ink },
  savings: { ...Typography.bodySm, color: Colors.primary, fontWeight: '600' },
  sectionHeader: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  issuesCard: {
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.canvas, borderRadius: Rounded.md,
    borderWidth: 1, borderColor: Colors.hairlineSoft,
    overflow: 'hidden',
  },
  issueItem: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md,
    padding: Spacing.base,
  },
  issueBorder: { borderTopWidth: 1, borderTopColor: Colors.hairlineSoft },
  issueIcon: { fontSize: 16, marginTop: 2 },
  issueTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  issueDesc: { ...Typography.badge, color: Colors.muted },
  issueTag: {
    borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2,
  },
  issueTagText: { ...Typography.badge, fontWeight: '600' },
  proCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.base,
    backgroundColor: '#f3eeff', borderRadius: Rounded.md,
    padding: Spacing.md,
  },
  proBadge: {
    backgroundColor: Colors.proColor, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2,
  },
  proBadgeText: { ...Typography.badge, color: Colors.onPrimary, fontWeight: '700' },
  proText: { ...Typography.bodySm, color: Colors.body, flex: 1 },
  proArrow: { fontSize: 20, color: Colors.muted },
  actionRow: {
    flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.sm,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
  },
  actionBtn: {
    flex: 1, backgroundColor: Colors.canvas, borderRadius: Rounded.sm,
    borderWidth: 1, borderColor: Colors.ink,
    paddingVertical: Spacing.md, alignItems: 'center',
  },
  actionBtnText: { ...Typography.buttonSm, color: Colors.ink },
  primaryBtn: {
    marginHorizontal: Spacing.base, marginTop: Spacing.base,
    backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingVertical: Spacing.md + 2, alignItems: 'center',
  },
  primaryBtnText: { ...Typography.buttonMd, color: Colors.onPrimary },
  spacer: { height: 40 },
});
