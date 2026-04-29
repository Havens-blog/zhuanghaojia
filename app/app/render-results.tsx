import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchRenderTask } from '../src/lib/api-renders';
import type { RenderTask } from '../src/lib/api-types';
import { Colors, Rounded, Spacing, Typography } from '../src/theme/tokens';
import { getPlanColor, parseBudget, parsePlans } from './render-results.helpers';

export default function RenderResultsScreen() {
  const router = useRouter();
  const { task_id } = useLocalSearchParams<{ task_id?: string }>();
  const [task, setTask] = useState<RenderTask | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!task_id) { setLoading(false); return; }
    fetchRenderTask(Number(task_id)).then((data) => {
      setTask(data);
    }).finally(() => setLoading(false));
  }, [task_id]);

  const plans = parsePlans(task?.result_image_urls ?? null);
  const budget = parseBudget(task?.budget_estimate ?? null);
  const roomLabel = `${task?.room_type ?? '客厅'} · ${task?.style ?? '现代简约'}`;

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: Spacing.md }}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={{ ...Typography.bodySm, color: Colors.muted }}>正在加载效果图…</Text>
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
          <Text style={styles.navTitle}>效果图方案</Text>
          <Pressable hitSlop={12} onPress={() => Alert.alert('分享', '效果图分享功能开发中')}>
            <Text style={styles.shareBtn}>↗</Text>
          </Pressable>
        </View>

        <View style={styles.meta}>
          <Text style={styles.metaRoom}>{roomLabel}</Text>
          <Text style={styles.metaCount}>{plans.length}套方案</Text>
        </View>

        {plans.length > 0 ? (
          <View style={styles.grid}>
            {plans.map((plan, i) => (
              <Pressable key={plan.id} style={[styles.planCard, selected === i && styles.planSelected]} onPress={() => setSelected(i)}>
                <View style={[styles.planImg, { backgroundColor: getPlanColor(i) }]}>
                  <Text style={[styles.planBadge, selected === i && styles.planBadgeActive]}>{plan.id}</Text>
                  {selected === i && <View style={styles.planOverlay} />}
                </View>
                <Text style={[styles.planLabel, selected === i && { color: Colors.primary }]}>{plan.label}</Text>
                {plan.tags.length > 0 && (
                  <View style={styles.planTags}>
                    {plan.tags.map((tag) => <Text key={tag} style={styles.planTag}>{tag}</Text>)}
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>暂无效果图数据</Text>
          </View>
        )}

        {budget && (
          <View style={styles.budgetCard}>
            <Text style={styles.budgetTitle}>💰 AI 预算估算</Text>
            <Text style={styles.budgetRange}>¥{budget.low?.toLocaleString()} — ¥{budget.high?.toLocaleString()}</Text>
            {budget.items?.map((item) => (
              <View key={item.name} style={styles.budgetRow}>
                <Text style={styles.budgetItemName}>{item.name}</Text>
                <Text style={styles.budgetItemAmount}>¥{item.amount?.toLocaleString()}</Text>
              </View>
            ))}
            <Text style={styles.budgetHint}>AI 生成，仅供参考</Text>
          </View>
        )}

        <View style={styles.actionList}>
          <Pressable style={styles.actionItem} onPress={() => router.push('/render-detail')}>
            <Text style={{ fontSize: 18 }}>📋</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>生成材料清单</Text>
              <Text style={styles.actionSub}>地板、墙面、灯具、家具</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </Pressable>
          <Pressable style={styles.actionItem} onPress={() => router.push('/')}>
            <Text style={{ fontSize: 18 }}>🏠</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>看同风格真实案例</Text>
              <Text style={styles.actionSub}>3套同户型真实花费</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </Pressable>
        </View>

        <View style={styles.footerBtns}>
          <Pressable style={styles.secondaryBtn} onPress={() => router.push('/render-generating')}>
            <Text style={styles.secondaryBtnText}>重新生成</Text>
          </Pressable>
          <Pressable style={styles.secondaryBtn} onPress={() => router.push('/render-style')}>
            <Text style={styles.secondaryBtnText}>换风格</Text>
          </Pressable>
          <Pressable style={styles.primaryBtn} onPress={() => Alert.alert('Pro功能', '高清下载为Pro会员功能')}>
            <Text style={styles.primaryBtnText}>下载高清图</Text>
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
  navBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingVertical: Spacing.md },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  shareBtn: { fontSize: 22, color: Colors.muted },
  meta: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: Spacing.base, paddingBottom: Spacing.md },
  metaRoom: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  metaCount: { ...Typography.bodySm, color: Colors.muted },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.base, gap: Spacing.base },
  planCard: { width: '47%', borderRadius: Rounded.md, overflow: 'hidden', borderWidth: 1.5, borderColor: 'transparent', backgroundColor: Colors.canvas },
  planSelected: { borderColor: Colors.primary },
  planImg: { height: 130, justifyContent: 'space-between', padding: Spacing.sm },
  planBadge: { ...Typography.titleMd, color: Colors.muted, fontSize: 14, backgroundColor: Colors.canvas + '99', borderRadius: Rounded.full, width: 28, height: 28, textAlign: 'center', lineHeight: 28, alignSelf: 'flex-start' },
  planBadgeActive: { color: Colors.primary, backgroundColor: Colors.canvas },
  planOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 40, backgroundColor: Colors.primary + '22' },
  planLabel: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500', paddingHorizontal: Spacing.sm, paddingTop: Spacing.sm },
  planTags: { flexDirection: 'row', gap: 4, paddingHorizontal: Spacing.sm, paddingBottom: Spacing.sm, flexWrap: 'wrap' },
  planTag: { ...Typography.badge, color: Colors.muted, fontSize: 10 },
  budgetCard: { marginHorizontal: Spacing.base, marginTop: Spacing.lg, backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md, padding: Spacing.base },
  budgetTitle: { ...Typography.titleSm, color: Colors.ink, fontSize: 14, marginBottom: Spacing.sm },
  budgetRange: { ...Typography.bodySm, color: Colors.ink, fontWeight: '600', marginBottom: Spacing.sm },
  budgetRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 2 },
  budgetItemName: { ...Typography.badge, color: Colors.body },
  budgetItemAmount: { ...Typography.badge, color: Colors.ink, fontWeight: '500' },
  budgetHint: { ...Typography.badge, color: Colors.muted, marginTop: Spacing.sm },
  actionList: { marginHorizontal: Spacing.base, marginTop: Spacing.lg, backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md, overflow: 'hidden' },
  actionItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.base, borderBottomWidth: 1, borderBottomColor: Colors.hairlineSoft },
  actionTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  actionSub: { ...Typography.badge, color: Colors.muted },
  actionArrow: { fontSize: 20, color: Colors.muted },
  footerBtns: { flexDirection: 'row', gap: Spacing.sm, marginHorizontal: Spacing.base, marginTop: Spacing.xl },
  secondaryBtn: { flex: 1, backgroundColor: Colors.canvas, borderRadius: Rounded.sm, borderWidth: 1, borderColor: Colors.ink, paddingVertical: Spacing.sm, alignItems: 'center' },
  secondaryBtnText: { ...Typography.badge, color: Colors.ink },
  primaryBtn: { flex: 1, backgroundColor: Colors.primary, borderRadius: Rounded.sm, paddingVertical: Spacing.sm, alignItems: 'center' },
  primaryBtnText: { ...Typography.badge, color: Colors.onPrimary },
  emptyCard: { marginHorizontal: Spacing.base, backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md, padding: Spacing.xl, alignItems: 'center' },
  emptyText: { ...Typography.bodySm, color: Colors.muted },
  spacer: { height: 40 },
});
