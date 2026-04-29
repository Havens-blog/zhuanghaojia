import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded, Shadows } from '../src/theme/tokens';

interface MaterialPrice {
  channel: string;
  price: string;
  isBest?: boolean;
  diff?: string;
  isDanger?: boolean;
}

interface MaterialItem {
  brand: string;
  model: string;
  prices: MaterialPrice[];
  saveText: string;
}

const MATERIALS: MaterialItem[] = [
  {
    brand: '马可波罗瓷砖',
    model: 'CZ8080 抛釉砖 800x800',
    prices: [
      { channel: '京东自营', price: '¥58/片', isBest: true },
      { channel: '红星美凯龙', price: '¥72/片', diff: '+24%' },
      { channel: '装修公司报价', price: '¥85/片', diff: '+47%', isDanger: true },
    ],
    saveText: '90㎡可省 ¥4,860',
  },
  {
    brand: '立邦乳胶漆',
    model: '净味全效 5合1 18L',
    prices: [
      { channel: '京东自营', price: '¥498/桶', isBest: true },
      { channel: '天猫旗舰店', price: '¥538/桶', diff: '+8%' },
      { channel: '建材市场', price: '¥520/桶', diff: '+4%' },
    ],
    saveText: '全屋可省 ¥160',
  },
];

export default function MaterialSearchScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>材料比价</Text>
        </View>

        {/* Search bar */}
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <Text style={styles.searchPlaceholder}>搜索材料品牌、型号...</Text>
          </View>
          <Pressable style={styles.scanBtn} onPress={() => Alert.alert('扫码', '扫码比价功能开发中')}>
            <Text style={styles.scanBtnText}>📷 扫码</Text>
          </Pressable>
        </View>

        {/* Section header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>热门比价</Text>
          <Pressable onPress={() => Alert.alert('提示', '更多材料即将上线')}>
            <Text style={styles.sectionAction}>更多 ›</Text>
          </Pressable>
        </View>

        {/* Material cards */}
        {MATERIALS.map((mat, idx) => (
          <View key={idx} style={styles.materialCard}>
            <Text style={styles.matBrand}>{mat.brand}</Text>
            <Text style={styles.matModel}>{mat.model}</Text>

            {mat.prices.map((p, pi) => (
              <View key={pi} style={styles.priceRow}>
                <Text style={styles.priceChannel}>{p.channel}</Text>
                <Text style={[
                  styles.priceAmount,
                  p.isBest && styles.priceBest,
                  p.isDanger && styles.priceDanger,
                ]}>
                  {p.price}
                </Text>
                {p.isBest && (
                  <View style={styles.bestTag}>
                    <Text style={styles.bestTagText}>最低价</Text>
                  </View>
                )}
                {p.diff && (
                  <Text style={[styles.diffTag, p.isDanger && { color: '#ff385c' }]}>{p.diff}</Text>
                )}
              </View>
            ))}

            <View style={styles.matActions}>
              <Text style={styles.matSave}>💰 {mat.saveText}</Text>
              <Pressable style={styles.buyBtn} onPress={() => Alert.alert('购买', '即将跳转至电商页面')}>
                <Text style={styles.buyBtnText}>去购买 ›</Text>
              </Pressable>
            </View>
          </View>
        ))}

        <Text style={styles.sourceHint}>
          📍 价格采集于 2026年4月28日 · 京东/天猫公开数据
        </Text>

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
  searchRow: {
    flexDirection: 'row', gap: Spacing.sm,
    paddingHorizontal: Spacing.base, alignItems: 'center',
  },
  searchBar: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  searchIcon: { fontSize: 16 },
  searchPlaceholder: { ...Typography.bodySm, color: Colors.muted },
  scanBtn: {
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.md,
  },
  scanBtnText: { ...Typography.badge, color: Colors.body },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingTop: Spacing.xl, paddingBottom: Spacing.sm,
  },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  sectionAction: { ...Typography.bodySm, color: Colors.muted },
  materialCard: {
    marginHorizontal: Spacing.base, marginBottom: Spacing.base,
    backgroundColor: Colors.canvas, borderRadius: Rounded.md,
    borderWidth: 1, borderColor: Colors.hairlineSoft,
    padding: Spacing.base,
  },
  matBrand: { ...Typography.titleMd, color: Colors.ink, fontSize: 15 },
  matModel: { ...Typography.badge, color: Colors.muted, marginBottom: Spacing.sm },
  priceRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  priceChannel: { ...Typography.bodySm, color: Colors.body, width: 110 },
  priceAmount: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  priceBest: { color: '#008a05', fontWeight: '600' },
  priceDanger: { color: '#ff385c' },
  bestTag: {
    backgroundColor: '#edfcf0', borderRadius: Rounded.full,
    paddingHorizontal: 6, paddingVertical: 1,
  },
  bestTagText: { ...Typography.badge, color: '#008a05', fontSize: 9 },
  diffTag: { ...Typography.badge, color: '#e07912' },
  matActions: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingTop: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.hairlineSoft,
    marginTop: Spacing.sm,
  },
  matSave: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  buyBtn: {
    backgroundColor: Colors.primary, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs,
  },
  buyBtnText: { ...Typography.badge, color: Colors.onPrimary },
  sourceHint: {
    ...Typography.badge, color: Colors.muted,
    paddingHorizontal: Spacing.base, marginTop: Spacing.sm,
  },
  spacer: { height: 40 },
});
