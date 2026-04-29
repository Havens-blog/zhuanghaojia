import { useState } from 'react';
import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

interface PlanCard {
  id: string;
  label: string;
  tags: string[];
  gradient: [string, string];
}

const PLANS: PlanCard[] = [
  { id: 'A', label: '暖调简约', tags: ['暖灰+木色', '开放明亮'], gradient: ['#f8e8e0', '#c8a888'] },
  { id: 'B', label: '冷调简约', tags: ['灰白+金属', '利落线条'], gradient: ['#e8ecf0', '#a8b8c8'] },
  { id: 'C', label: '木质感', tags: ['原木+白', '自然温馨'], gradient: ['#e8f0e4', '#a8c8a0'] },
  { id: 'D', label: '质感灰', tags: ['微水泥+布艺', '高级质感'], gradient: ['#f0ece4', '#c8b898'] },
];

export default function RenderResultsScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState('A');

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
          <Text style={styles.metaRoom}>客厅 · 现代简约</Text>
          <Text style={styles.metaCount}>4套方案</Text>
        </View>

        {/* Plan grid 2x2 */}
        <View style={styles.grid}>
          {PLANS.map((plan) => (
            <Pressable
              key={plan.id}
              style={[styles.planCard, selected === plan.id && styles.planSelected]}
              onPress={() => setSelected(plan.id)}
            >
              <View style={[styles.planImg, { backgroundColor: plan.gradient[0] }]}>
                <Text style={[styles.planBadge, selected === plan.id && styles.planBadgeActive]}>
                  {plan.id}
                </Text>
                {selected === plan.id && <View style={styles.planOverlay} />}
              </View>
              <Text style={[styles.planLabel, selected === plan.id && { color: Colors.primary }]}>
                {plan.label}
              </Text>
              <View style={styles.planTags}>
                {plan.tags.map((tag) => (
                  <Text key={tag} style={styles.planTag}>{tag}</Text>
                ))}
              </View>
            </Pressable>
          ))}
        </View>

        {/* Compare entry */}
        <Pressable style={styles.compareEntry} onPress={() => router.push('/render-detail')}>
          <Text style={{ fontSize: 16 }}>🔲</Text>
          <Text style={styles.compareText}>改造前 vs 改造后 对比</Text>
          <Text style={styles.compareArrow}>›</Text>
        </Pressable>

        {/* Actions for selected */}
        <View style={styles.actionList}>
          <Pressable style={styles.actionItem} onPress={() => router.push('/render-detail')}>
            <Text style={{ fontSize: 18 }}>💰</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>这个风格要花多少钱？</Text>
              <Text style={styles.actionSub}>AI预算估算</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </Pressable>
          <Pressable style={styles.actionItem} onPress={() => router.push('/render-detail')}>
            <Text style={{ fontSize: 18 }}>📋</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>生成材料清单</Text>
              <Text style={styles.actionSub}>地板、墙面、灯具、家具</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </Pressable>
          <Pressable
            style={styles.actionItem}
            onPress={() => router.push('/render-detail')}
          >
            <Text style={{ fontSize: 18 }}>🏠</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>看同风格真实案例</Text>
              <Text style={styles.actionSub}>3套同户型真实花费</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </Pressable>
        </View>

        {/* Footer buttons */}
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
  navBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  shareBtn: { fontSize: 22, color: Colors.muted },
  meta: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingHorizontal: Spacing.base, paddingBottom: Spacing.md,
  },
  metaRoom: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  metaCount: { ...Typography.bodySm, color: Colors.muted },
  grid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: Spacing.base, gap: Spacing.base,
  },
  planCard: {
    width: '47%', borderRadius: Rounded.md, overflow: 'hidden',
    borderWidth: 1.5, borderColor: 'transparent',
    backgroundColor: Colors.canvas,
  },
  planSelected: { borderColor: Colors.primary },
  planImg: {
    height: 130, justifyContent: 'space-between',
    padding: Spacing.sm,
  },
  planBadge: {
    ...Typography.titleMd, color: Colors.muted, fontSize: 14,
    backgroundColor: Colors.canvas + '99', borderRadius: Rounded.full,
    width: 28, height: 28, textAlign: 'center', lineHeight: 28,
    alignSelf: 'flex-start',
  },
  planBadgeActive: { color: Colors.primary, backgroundColor: Colors.canvas },
  planOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 40, backgroundColor: Colors.primary + '22' },
  planLabel: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500', paddingHorizontal: Spacing.sm, paddingTop: Spacing.sm },
  planTags: { flexDirection: 'row', gap: 4, paddingHorizontal: Spacing.sm, paddingBottom: Spacing.sm, flexWrap: 'wrap' },
  planTag: { ...Typography.badge, color: Colors.muted, fontSize: 10 },
  compareEntry: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.md,
  },
  compareText: { ...Typography.bodySm, color: Colors.ink, flex: 1 },
  compareArrow: { fontSize: 20, color: Colors.muted },
  actionList: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    overflow: 'hidden',
  },
  actionItem: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    padding: Spacing.base,
    borderBottomWidth: 1, borderBottomColor: Colors.hairlineSoft,
  },
  actionTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  actionSub: { ...Typography.badge, color: Colors.muted },
  actionArrow: { fontSize: 20, color: Colors.muted },
  footerBtns: {
    flexDirection: 'row', gap: Spacing.sm,
    marginHorizontal: Spacing.base, marginTop: Spacing.xl,
  },
  secondaryBtn: {
    flex: 1, backgroundColor: Colors.canvas, borderRadius: Rounded.sm,
    borderWidth: 1, borderColor: Colors.ink,
    paddingVertical: Spacing.sm, alignItems: 'center',
  },
  secondaryBtnText: { ...Typography.badge, color: Colors.ink },
  primaryBtn: {
    flex: 1, backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingVertical: Spacing.sm, alignItems: 'center',
  },
  primaryBtnText: { ...Typography.badge, color: Colors.onPrimary },
  spacer: { height: 40 },
});
