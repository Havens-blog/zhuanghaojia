import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Rounded } from '../../theme/tokens';
import { SectionHeader } from '../shared/section-header';

interface CaseItem {
  id: string;
  style: string;
  title: string;
  rating: string;
  reviews: string;
  price: string;
  type: string;
  gradient: [string, string];
}

const CASES: CaseItem[] = [
  {
    id: '1', style: '现代简约', title: '朝阳区 90㎡ 三居室',
    rating: '4.92', reviews: '128条评价', price: '12.8万',
    type: '全包', gradient: ['#f8e8e0', '#e8d5c4'],
  },
  {
    id: '2', style: '日式原木', title: '海淀区 75㎡ 二居室',
    rating: '4.87', reviews: '96条评价', price: '9.6万',
    type: '全包', gradient: ['#e8f0e4', '#d4e4cc'],
  },
  {
    id: '3', style: '轻奢', title: '望京 89㎡ 三居室',
    rating: '4.78', reviews: '64条评价', price: '15.2万',
    type: '全包', gradient: ['#e8e4f0', '#d4c8e0'],
  },
];

export function CaseSection() {
  return (
    <View>
      <SectionHeader title="真实案例 · 真实花费" actionText="查看全部 ›" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {CASES.map((c) => (
          <Pressable key={c.id} style={styles.card}>
            <View style={[styles.cardImg, { backgroundColor: c.gradient[0] }]}>
              <Text style={styles.cardImgIcon}>🏠</Text>
              <View style={styles.styleBadge}>
                <Text style={styles.styleBadgeText}>{c.style}</Text>
              </View>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{c.title}</Text>
              <View style={styles.cardMeta}>
                <Text style={styles.cardRating}>⭐ {c.rating}</Text>
                <Text style={styles.cardReviews}>{c.reviews}</Text>
              </View>
              <View style={styles.cardPriceRow}>
                <Text style={styles.cardPrice}>{c.price}</Text>
                <Text style={styles.cardType}>{c.type}</Text>
                <Text style={styles.verified}>✓已验证</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: Spacing.base, gap: Spacing.base },
  card: {
    width: 260,
    backgroundColor: Colors.canvas,
    borderRadius: Rounded.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.hairlineSoft,
  },
  cardImg: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImgIcon: { fontSize: 36 },
  styleBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.canvas,
    borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  styleBadgeText: { ...Typography.badge, color: Colors.ink },
  cardBody: { padding: Spacing.md, gap: 4 },
  cardTitle: { ...Typography.titleMd, color: Colors.ink, fontSize: 14 },
  cardMeta: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' },
  cardRating: { ...Typography.badge, color: Colors.ink },
  cardReviews: { ...Typography.badge, color: Colors.muted },
  cardPriceRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  cardPrice: { ...Typography.titleMd, color: Colors.ink, fontSize: 15 },
  cardType: { ...Typography.badge, color: Colors.muted },
  verified: { ...Typography.badge, color: '#008a05', fontSize: 10 },
});
