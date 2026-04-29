import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Rounded } from '../../theme/tokens';
import { SectionHeader } from '../shared/section-header';

interface PriceRow {
  label: string;
  value: string;
  range: string;
}

const PRICE_DATA: PriceRow[] = [
  { label: '半包均价', value: '680 元/㎡', range: '区间 520-850' },
  { label: '全包均价', value: '1,280 元/㎡', range: '区间 980-1,600' },
  { label: '水电改造', value: '120 元/m', range: '区间 80-160' },
];

export function PriceInsight() {
  return (
    <View>
      <SectionHeader title="本地装修行情" actionText="查看详情 ›" />
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.location}>📍 北京 · 朝阳区</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>实时数据</Text>
          </View>
        </View>
        <Text style={styles.dataSource}>
          基于 2,847 份真实报价单聚合 · 更新于2026年4月
        </Text>
        {PRICE_DATA.map((item) => (
          <View key={item.label} style={styles.priceRow}>
            <Text style={styles.priceLabel}>{item.label}</Text>
            <View>
              <Text style={styles.priceValue}>{item.value}</Text>
              <Text style={styles.priceRange}>{item.range}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.canvas,
    borderRadius: Rounded.md,
    borderWidth: 1,
    borderColor: Colors.hairlineSoft,
    padding: Spacing.base,
    gap: Spacing.md,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  location: { ...Typography.titleMd, color: Colors.ink },
  badge: {
    backgroundColor: '#edfcf0',
    borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  badgeText: { ...Typography.badge, color: '#008a05', fontSize: 10 },
  dataSource: { ...Typography.badge, color: Colors.muted },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.hairlineSoft,
  },
  priceLabel: { ...Typography.bodySm, color: Colors.body },
  priceValue: { ...Typography.titleMd, color: Colors.ink, textAlign: 'right' },
  priceRange: { ...Typography.badge, color: Colors.muted, textAlign: 'right' },
});
