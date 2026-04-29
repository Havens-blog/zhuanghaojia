import { View, Text, Pressable, ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Rounded } from '../../src/theme/tokens';

const MATCH_ITEMS = [
  { id: '1', name: '冰箱 → 厨房高柜', spec: '预留 650x700x1800mm · 西门子 KG86NAI', ok: true },
  { id: '2', name: '洗碗机 → 水槽柜', spec: '预留 580mm · 美的 RX600 需 600mm', ok: false, diff: '⚠ 宽度不足 20mm' },
  { id: '3', name: '蒸烤箱 → 中岛柜', spec: '预留 600x560mm · 方太 ZK-E8', ok: true },
  { id: '4', name: '洗衣机 → 阳台柜', spec: '预留深度 550mm · 海尔 EG100 需 610mm', ok: false, diff: '⚠ 深度不足 60mm' },
  { id: '5', name: '烘干机 → 阳台柜', spec: '叠放于洗衣机上方 · 小天鹅 TH100', ok: true },
];

export default function CustomScreen() {
  const matchCount = MATCH_ITEMS.filter((m) => m.ok).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>家电适配检测</Text>
        </View>
        <Text style={styles.subtitle}>定制柜体与家电尺寸智能匹配，杜绝返工</Text>

        {/* Score card */}
        <View style={styles.scoreCard}>
          <View style={styles.scoreRow}>
            <Text style={styles.scoreNum}>{matchCount}</Text>
            <Text style={styles.scoreLabel}> /5 匹配</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.scoreWarn}>⚠ {5 - matchCount}处尺寸冲突</Text>
            <Text style={styles.scoreSub}>需要调整定制方案或更换家电型号</Text>
          </View>
        </View>

        {/* Match list */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>适配检测结果</Text>
        </View>
        {MATCH_ITEMS.map((item) => (
          <View key={item.id} style={styles.matchItem}>
            <Text style={[styles.matchIcon, { color: item.ok ? '#008a05' : '#ff385c' }]}>
              {item.ok ? '✓' : '✗'}
            </Text>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.matchName}>{item.name}</Text>
              <Text style={[styles.matchSpec, !item.ok && { color: '#ff385c' }]}>{item.spec}</Text>
              {item.diff && (
                <Text style={[styles.matchDiff, { color: '#ff385c' }]}>{item.diff}</Text>
              )}
            </View>
          </View>
        ))}

        {/* AI recommendation */}
        <View style={styles.recoCard}>
          <Text style={styles.recoTitle}>🤖 AI替换推荐</Text>
          <View style={styles.recoItem}>
            <View style={{ flex: 1 }}>
              <Text style={styles.recoName}>海尔 EG100MATE5S</Text>
              <Text style={styles.recoSpec}>深度 540mm · 可完美适配阳台柜</Text>
            </View>
            <View style={styles.recoPrice}>
              <Text style={styles.recoPriceText}>¥3,299</Text>
              <Pressable onPress={() => Alert.alert('购买', '即将跳转至电商页面')}>
                <Text style={styles.recoBuy}>去购买 ›</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  header: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg },
  headerTitle: { ...Typography.displayLg, color: Colors.ink },
  subtitle: { ...Typography.bodySm, color: Colors.muted, paddingHorizontal: Spacing.base, marginTop: Spacing.xs },
  scoreCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.lg,
  },
  scoreRow: { flexDirection: 'row', alignItems: 'baseline' },
  scoreNum: { ...Typography.displayXl, color: Colors.ink, fontSize: 36 },
  scoreLabel: { ...Typography.titleMd, color: Colors.muted },
  scoreWarn: { ...Typography.bodySm, color: '#e07912', fontWeight: '600' },
  scoreSub: { ...Typography.badge, color: Colors.muted, marginTop: 2 },
  sectionHeader: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  matchItem: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.hairlineSoft,
  },
  matchIcon: { fontSize: 18, fontWeight: '700', marginTop: 2 },
  matchName: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  matchSpec: { ...Typography.badge, color: Colors.muted },
  matchDiff: { ...Typography.badge, fontWeight: '500', marginTop: 2 },
  recoCard: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: '#f0f7ff', borderRadius: Rounded.md,
    padding: Spacing.base,
  },
  recoTitle: { ...Typography.titleMd, color: Colors.ink, fontSize: 14, marginBottom: Spacing.sm },
  recoItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  recoName: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  recoSpec: { ...Typography.badge, color: Colors.muted },
  recoPrice: { alignItems: 'flex-end' },
  recoPriceText: { ...Typography.titleMd, color: Colors.ink, fontSize: 14 },
  recoBuy: { ...Typography.badge, color: Colors.primary, marginTop: 2 },
  spacer: { height: 24 },
});
