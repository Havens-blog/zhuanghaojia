import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

const ROWS = [
  {
    label: '水电改造',
    best: { name: '张工长', val: '¥10,200', status: '合理' },
    other: { name: '李工长', val: '¥18,500', status: '溢价81%', danger: true },
    market: '¥10,800',
  },
  {
    label: '瓷砖铺贴',
    best: { name: '张工长', val: '¥12,000', status: '合理' },
    other: { name: '李工长', val: '¥19,000', status: '溢价58%', danger: true },
    market: '¥12,100',
  },
  {
    label: '墙面工程',
    best: { name: '张工长', val: '¥14,500', status: '合理' },
    other: { name: '李工长', val: '¥12,800', status: '合理' },
    market: '¥13,500',
  },
  {
    label: '防水工程',
    best: { name: '张工长', val: '¥3,800', status: '含' },
    other: { name: '李工长', val: '未包含', status: '漏项', danger: true },
    market: '¥3,600',
  },
  {
    label: '全屋定制',
    best: { name: '张工长', val: '¥58,000', status: '合理' },
    other: { name: '李工长', val: '¥62,000', status: '溢价7%' },
    market: '¥56,000',
  },
];

const TOTALS = { best: '¥134,600', other: '¥158,000', market: '¥132,000' };

export default function QuoteCompareScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>多份报价对比</Text>
        </View>

        {/* Recommendation banner */}
        <View style={styles.recBanner}>
          <View style={styles.recBadge}>
            <Text style={styles.recBadgeText}>推荐</Text>
          </View>
          <Text style={styles.recText}>
            张工长报价整体最优，比最贵方案省 <Text style={styles.bold}>¥23,400</Text>
          </Text>
        </View>

        {/* Table header */}
        <View style={styles.tableHeader}>
          <View style={styles.colLabel} />
          <View style={[styles.col, styles.colBest]}>
            <Text style={styles.colNameBest}>张工长</Text>
            <Text style={styles.colTotal}>¥134,600</Text>
          </View>
          <View style={styles.col}>
            <Text style={styles.colName}>李工长</Text>
            <Text style={styles.colTotal}>¥158,000</Text>
          </View>
          <View style={styles.col}>
            <Text style={styles.colName}>市场基准</Text>
            <Text style={styles.colTotal}>¥132,000</Text>
          </View>
        </View>

        {/* Table rows */}
        {ROWS.map((row, i) => (
          <View key={i} style={[styles.tableRow, i % 2 === 0 && { backgroundColor: Colors.surfaceSoft }]}>
            <View style={styles.colLabel}>
              <Text style={styles.rowLabel}>{row.label}</Text>
            </View>
            <View style={[styles.col, styles.colBest]}>
              <Text style={styles.valBest}>{row.best.val}</Text>
              <Text style={styles.valOk}>{row.best.status}</Text>
            </View>
            <View style={styles.col}>
              <Text style={[styles.val, row.other.danger && styles.valDanger]}>{row.other.val}</Text>
              <Text style={[styles.valStatus, row.other.danger && { color: '#ff385c' }]}>{row.other.status}</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.val}>{row.market}</Text>
              <Text style={styles.valRef}>均价</Text>
            </View>
          </View>
        ))}

        {/* Total row */}
        <View style={styles.totalRow}>
          <View style={styles.colLabel}>
            <Text style={styles.rowLabelBold}>总计</Text>
          </View>
          <View style={[styles.col, styles.colBest]}>
            <Text style={styles.valBestBold}>{TOTALS.best}</Text>
          </View>
          <View style={styles.col}>
            <Text style={styles.valBold}>{TOTALS.other}</Text>
          </View>
          <View style={styles.col}>
            <Text style={styles.valBold}>{TOTALS.market}</Text>
          </View>
        </View>

        <Pressable style={styles.primaryBtn} onPress={() => Alert.alert('导出', '对比报告导出功能开发中')}>
          <Text style={styles.primaryBtnText}>导出对比报告</Text>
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
  recBanner: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    marginHorizontal: Spacing.base,
    backgroundColor: '#edfcf0', borderRadius: Rounded.md,
    padding: Spacing.md,
  },
  recBadge: { backgroundColor: '#008a05', borderRadius: Rounded.full, paddingHorizontal: 8, paddingVertical: 2 },
  recBadgeText: { ...Typography.badge, color: Colors.onPrimary },
  recText: { ...Typography.bodySm, color: Colors.ink, flex: 1 },
  bold: { fontWeight: '600' },
  tableHeader: {
    flexDirection: 'row', marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    paddingBottom: Spacing.sm, borderBottomWidth: 2, borderBottomColor: Colors.ink,
  },
  colLabel: { width: 72 },
  col: { flex: 1, alignItems: 'center' },
  colBest: { backgroundColor: '#edfcf044', borderRadius: Rounded.xs },
  colNameBest: { ...Typography.badge, color: '#008a05', fontWeight: '700' },
  colName: { ...Typography.badge, color: Colors.muted },
  colTotal: { ...Typography.badge, color: Colors.ink, fontWeight: '500' },
  tableRow: { flexDirection: 'row', paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm },
  rowLabel: { ...Typography.bodySm, color: Colors.body },
  rowLabelBold: { ...Typography.bodySm, color: Colors.ink, fontWeight: '700' },
  val: { ...Typography.badge, color: Colors.ink, textAlign: 'center' },
  valBest: { ...Typography.badge, color: '#008a05', textAlign: 'center', fontWeight: '600' },
  valOk: { ...Typography.badge, color: '#008a05', fontSize: 10 },
  valDanger: { color: '#ff385c' },
  valStatus: { ...Typography.badge, color: '#e07912', fontSize: 10 },
  valRef: { ...Typography.badge, color: Colors.muted, fontSize: 10 },
  valBold: { ...Typography.bodySm, color: Colors.ink, fontWeight: '700', textAlign: 'center' },
  valBestBold: { ...Typography.bodySm, color: '#008a05', fontWeight: '700', textAlign: 'center' },
  totalRow: {
    flexDirection: 'row', paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    borderTopWidth: 2, borderTopColor: Colors.ink,
  },
  primaryBtn: {
    marginHorizontal: Spacing.base, marginTop: Spacing.xl,
    backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingVertical: Spacing.md + 2, alignItems: 'center',
  },
  primaryBtnText: { ...Typography.buttonMd, color: Colors.onPrimary },
  spacer: { height: 40 },
});
