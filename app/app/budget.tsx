import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

interface BudgetItem {
  name: string;
  spent: number;
  budget: number;
  overBudget: boolean;
}

const ITEMS: BudgetItem[] = [
  { name: '水电改造', spent: 18500, budget: 15000, overBudget: true },
  { name: '瓷砖地板', spent: 16100, budget: 22000, overBudget: false },
  { name: '全屋定制', spent: 14000, budget: 28000, overBudget: false },
  { name: '墙面工程', spent: 7500, budget: 12500, overBudget: false },
  { name: '厨卫洁具', spent: 5000, budget: 15000, overBudget: false },
];

export default function BudgetScreen() {
  const router = useRouter();
  const totalBudget = 150000;
  const totalSpent = ITEMS.reduce((s, i) => s + i.spent, 0);
  const pct = Math.round((totalSpent / totalBudget) * 100);
  const remaining = totalBudget - totalSpent;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>预算管理</Text>
        </View>

        {/* Overview ring */}
        <View style={styles.overview}>
          <View style={styles.ringWrap}>
            <View style={styles.ringOuter}>
              <View style={[styles.ringFill, { height: `${pct}%` }]} />
            </View>
            <View style={styles.ringCenter}>
              <Text style={styles.ringPct}>{pct}%</Text>
              <Text style={styles.ringLabel}>已使用</Text>
            </View>
          </View>
          <View style={styles.overviewNums}>
            <View style={styles.numRow}>
              <Text style={styles.numLabel}>总预算</Text>
              <Text style={styles.numValue}>¥{totalBudget.toLocaleString()}</Text>
            </View>
            <View style={styles.numRow}>
              <Text style={styles.numLabel}>已支出</Text>
              <Text style={[styles.numValue, { color: '#e07912' }]}>¥{totalSpent.toLocaleString()}</Text>
            </View>
            <View style={styles.numRow}>
              <Text style={styles.numLabel}>剩余</Text>
              <Text style={[styles.numValue, { color: '#008a05' }]}>¥{remaining.toLocaleString()}</Text>
            </View>
          </View>
        </View>

        {/* Alert */}
        <View style={styles.alertCard}>
          <Text style={styles.alertIcon}>⚠</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.alertTitle}>水电改造超预算 23%</Text>
            <Text style={styles.alertText}>实际 ¥18,500 / 预算 ¥15,000</Text>
          </View>
        </View>

        {/* Budget items */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>分项预算</Text>
        </View>
        {ITEMS.map((item) => {
          const pctItem = Math.min(100, Math.round((item.spent / item.budget) * 100));
          return (
            <View key={item.name} style={styles.budgetRow}>
              <Text style={styles.budgetName}>{item.name}</Text>
              <View style={styles.barWrap}>
                <View style={[
                  styles.barFill,
                  { width: `${pctItem}%`, backgroundColor: item.overBudget ? '#ff385c' : Colors.primary },
                ]} />
              </View>
              <Text style={[styles.budgetNums, item.overBudget && { color: '#ff385c' }]}>
                {item.spent.toLocaleString()} / {item.budget.toLocaleString()}
              </Text>
            </View>
          );
        })}

        <Pressable style={styles.primaryBtn} onPress={() => Alert.alert('记录', '支出记录功能开发中')}>
          <Text style={styles.primaryBtnText}>+ 记录支出</Text>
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
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  overview: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.lg,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.lg,
  },
  ringWrap: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: Colors.hairlineSoft, justifyContent: 'center', alignItems: 'center',
    overflow: 'hidden',
  },
  ringOuter: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'flex-end',
  },
  ringFill: {
    backgroundColor: Colors.primary, width: '100%',
  },
  ringCenter: {
    alignItems: 'center',
  },
  ringPct: { ...Typography.titleMd, color: Colors.ink, fontWeight: '700' },
  ringLabel: { ...Typography.badge, color: Colors.muted },
  overviewNums: { flex: 1, gap: Spacing.sm },
  numRow: { flexDirection: 'row', justifyContent: 'space-between' },
  numLabel: { ...Typography.bodySm, color: Colors.muted },
  numValue: { ...Typography.bodySm, color: Colors.ink, fontWeight: '600' },
  alertCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base,
    backgroundColor: '#fff5eb', borderRadius: Rounded.md,
    padding: Spacing.md,
  },
  alertIcon: { fontSize: 18 },
  alertTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '600' },
  alertText: { ...Typography.badge, color: Colors.muted },
  sectionHeader: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  budgetRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm,
  },
  budgetName: { ...Typography.bodySm, color: Colors.body, width: 64 },
  barWrap: {
    flex: 1, height: 8, borderRadius: 4,
    backgroundColor: Colors.hairlineSoft,
  },
  barFill: { height: 8, borderRadius: 4 },
  budgetNums: { ...Typography.badge, color: Colors.body, width: 110, textAlign: 'right' },
  primaryBtn: {
    marginHorizontal: Spacing.base, marginTop: Spacing.xl,
    backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingVertical: Spacing.md + 2, alignItems: 'center',
  },
  primaryBtnText: { ...Typography.buttonMd, color: Colors.onPrimary },
  spacer: { height: 40 },
});
