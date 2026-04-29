import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

const BUDGET_ITEMS = [
  { cat: '墙面工程（微水泥质感）', price: '¥5,000 - 7,000' },
  { cat: '地板（浅色木地板）', price: '¥6,000 - 9,000' },
  { cat: '灯具（筒灯+吊灯）', price: '¥2,000 - 4,000' },
  { cat: '窗帘+布艺', price: '¥3,000 - 5,000' },
  { cat: '家具（沙发+茶几+电视柜）', price: '¥10,000 - 15,000' },
  { cat: '装饰+绿植', price: '¥1,500 - 3,000' },
  { cat: '人工费', price: '¥4,500 - 6,000' },
];

const ROOMS = [
  { icon: '🏢', name: '客厅', done: true },
  { icon: '💤', name: '主卧', done: false },
  { icon: '🍳', name: '厨房', done: false },
  { icon: '🚿', name: '卫生间', done: false },
];

export default function RenderDetailScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>方案详情</Text>
          <Pressable hitSlop={12} onPress={() => Alert.alert('分享', '效果图分享功能开发中')}>
            <Text style={styles.shareBtn}>↗</Text>
          </Pressable>
        </View>

        {/* Hero image */}
        <View style={styles.hero}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>方案A · 暖调简约</Text>
          </View>
          <View style={styles.heroActions}>
            <Pressable onPress={() => Alert.alert('对比', '前后对比功能开发中')}>
              <Text style={styles.heroAction}>📱 对比</Text>
            </Pressable>
            <Pressable onPress={() => Alert.alert('保存', '已保存到相册')}>
              <Text style={styles.heroAction}>💾 保存</Text>
            </Pressable>
            <Pressable onPress={() => Alert.alert('分享', '效果图分享功能开发中')}>
              <Text style={styles.heroAction}>📤 分享</Text>
            </Pressable>
          </View>
        </View>

        {/* AI budget estimate */}
        <View style={styles.budgetCard}>
          <View style={styles.budgetHeader}>
            <Text style={styles.budgetTitle}>💰 AI预算估算</Text>
            <View style={styles.budgetBadge}>
              <Text style={styles.budgetBadgeText}>基于效果图分析</Text>
            </View>
          </View>
          <View style={styles.budgetTotal}>
            <Text style={styles.budgetLabel}>客厅改造预估</Text>
            <Text style={styles.budgetAmount}>¥32,000 - 45,000</Text>
          </View>
          <View style={styles.budgetBreakdown}>
            {BUDGET_ITEMS.map((item) => (
              <View key={item.cat} style={styles.budgetRow}>
                <Text style={styles.budgetCat}>{item.cat}</Text>
                <Text style={styles.budgetPrice}>{item.price}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.budgetNote}>基于北京朝阳区市场均价 · 仅供参考</Text>
        </View>

        <View style={styles.divider} />

        {/* Real cases */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>同风格真实花费</Text>
        </View>
        <View style={styles.caseList}>
          <Pressable
            style={styles.caseItem}
            onPress={() => router.push('/case-detail')}
          >
            <View style={[styles.caseImg, { backgroundColor: '#f8e8e0' }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.caseTitle}>朝阳区 90㎡ 现代简约</Text>
              <Text style={styles.caseDetail}>客厅花费 ¥38,200 · 全屋 12.8万</Text>
              <Text style={styles.caseLink}>查看完整花费 ›</Text>
            </View>
          </Pressable>
          <Pressable style={styles.caseItem} onPress={() => router.push('/case-detail')}>
            <View style={[styles.caseImg, { backgroundColor: '#f8e8e0' }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.caseTitle}>望京 89㎡ 现代简约</Text>
              <Text style={styles.caseDetail}>客厅花费 ¥42,000 · 全屋 15.2万</Text>
              <Text style={styles.caseLink}>查看完整花费 ›</Text>
            </View>
          </Pressable>
        </View>

        {/* Other rooms */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>继续生成其他房间</Text>
        </View>
        <View style={styles.roomRow}>
          {ROOMS.map((room) => (
            <Pressable
              key={room.name}
              style={styles.roomItem}
              onPress={() => !room.done && router.push('/render-upload')}
            >
              <Text style={styles.roomIcon}>{room.icon}</Text>
              <Text style={styles.roomName}>{room.name}</Text>
              {room.done ? (
                <Text style={styles.roomDone}>✓ 已生成</Text>
              ) : (
                <Text style={styles.roomGen}>生成 ›</Text>
              )}
            </Pressable>
          ))}
        </View>

        {/* Full house CTA */}
        <Pressable style={styles.fullHouseCard} onPress={() => router.push('/render-upload')}>
          <Text style={{ fontSize: 24 }}>🏠</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.fhTitle}>一键生成全屋效果图+预算</Text>
            <Text style={styles.fhSub}>包含所有房间 · 完整装修方案</Text>
          </View>
          <Text style={styles.fhBtn}>生成全屋 ›</Text>
        </Pressable>

        {/* Pro card */}
        <Pressable style={styles.proCard} onPress={() => router.push('/login')}>
          <View style={styles.proTag}>
            <Text style={styles.proTagText}>PRO</Text>
          </View>
          <Text style={styles.proText}>Pro会员：全屋无限生成 + 高清PDF导出 + 材料清单</Text>
          <Text style={styles.proArrow}>›</Text>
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
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  shareBtn: { fontSize: 22, color: Colors.muted },
  hero: {
    marginHorizontal: Spacing.base, height: 200,
    backgroundColor: '#f8e8e0', borderRadius: Rounded.md,
    padding: Spacing.lg, justifyContent: 'space-between',
  },
  heroBadge: {
    backgroundColor: Colors.canvas + 'dd', borderRadius: Rounded.full,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs,
    alignSelf: 'flex-start',
  },
  heroBadgeText: { ...Typography.caption, color: Colors.ink },
  heroActions: { flexDirection: 'row', gap: Spacing.lg },
  heroAction: { ...Typography.badge, color: Colors.canvas, backgroundColor: Colors.ink + '88', borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 3 },
  budgetCard: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: Colors.canvas, borderRadius: Rounded.md,
    borderWidth: 1, borderColor: Colors.hairlineSoft,
    padding: Spacing.lg,
  },
  budgetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  budgetTitle: { ...Typography.titleMd, color: Colors.ink },
  budgetBadge: { backgroundColor: '#edfcf0', borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  budgetBadgeText: { ...Typography.badge, color: '#008a05', fontSize: 10 },
  budgetTotal: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginTop: Spacing.md, paddingBottom: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.hairlineSoft,
  },
  budgetLabel: { ...Typography.bodySm, color: Colors.body },
  budgetAmount: { ...Typography.titleMd, color: Colors.ink, fontSize: 17 },
  budgetBreakdown: { marginTop: Spacing.sm, gap: Spacing.xs },
  budgetRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Spacing.xs },
  budgetCat: { ...Typography.bodySm, color: Colors.body },
  budgetPrice: { ...Typography.bodySm, color: Colors.ink },
  budgetNote: { ...Typography.badge, color: Colors.muted, marginTop: Spacing.md },
  divider: { height: 1, backgroundColor: Colors.hairlineSoft, marginHorizontal: Spacing.base, marginTop: Spacing.lg },
  sectionHeader: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  caseList: { paddingHorizontal: Spacing.base, gap: Spacing.md },
  caseItem: {
    flexDirection: 'row', gap: Spacing.md,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.md,
  },
  caseImg: { width: 64, height: 48, borderRadius: Rounded.xs },
  caseTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  caseDetail: { ...Typography.badge, color: Colors.muted, marginTop: 2 },
  caseLink: { ...Typography.badge, color: Colors.primary, marginTop: 2 },
  roomRow: {
    flexDirection: 'row', paddingHorizontal: Spacing.base,
    gap: Spacing.md,
  },
  roomItem: { alignItems: 'center', gap: Spacing.xs, width: 72 },
  roomIcon: { fontSize: 22 },
  roomName: { ...Typography.badge, color: Colors.ink },
  roomDone: { ...Typography.badge, color: '#008a05', fontSize: 10 },
  roomGen: { ...Typography.badge, color: Colors.primary, fontSize: 10 },
  fullHouseCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: '#fff0f3', borderRadius: Rounded.md,
    padding: Spacing.base,
  },
  fhTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '600' },
  fhSub: { ...Typography.badge, color: Colors.muted },
  fhBtn: {
    backgroundColor: Colors.primary, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs,
  },
  proCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.base,
    backgroundColor: '#f3eeff', borderRadius: Rounded.md, padding: Spacing.md,
  },
  proTag: { backgroundColor: Colors.proColor, borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  proTagText: { ...Typography.badge, color: Colors.onPrimary, fontWeight: '700' },
  proText: { ...Typography.bodySm, color: Colors.body, flex: 1 },
  proArrow: { fontSize: 20, color: Colors.muted },
  spacer: { height: 40 },
});
