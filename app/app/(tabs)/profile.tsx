import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../../src/theme/tokens';

const MENU_ITEMS = [
  { icon: '📋', title: '报价审核记录', sub: '3份报价 · 2份有风险', route: '/review' as const },
  { icon: '💰', title: '预算管理', sub: '已支出 ¥93,100 / 预算 ¥150,000', route: '/budget' as const },
  { icon: '🏠', title: '装企查询', sub: '查看施工方经营状况', route: '/enterprise' as const },
  { icon: '🎁', title: '政策补贴', sub: '以旧换新补贴 · 补贴计算器', route: '/budget' as const },
  { icon: '📊', title: '我的数据贡献', sub: '已贡献3份报价数据 · 帮助了128位业主', route: '/review' as const },
];

export default function ProfileScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>我的</Text>
          <Pressable hitSlop={12} onPress={() => router.push('/login')}>
            <Text style={styles.gear}>⚙️</Text>
          </Pressable>
        </View>

        {/* Profile header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>林</Text>
          </View>
          <Text style={styles.userName}>林女士</Text>
          <Text style={styles.userMeta}>朝阳区望京 · 正在装修中</Text>
        </View>

        {/* Pro card */}
        <Pressable style={styles.proCard} onPress={() => router.push('/login')}>
          <Text style={styles.proCrown}>👑</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.proTitle}>升级 Pro 会员</Text>
            <Text style={styles.proSub}>无限审核 · 详细报告 · 合同审查</Text>
          </View>
          <View style={styles.proBtn}>
            <Text style={styles.proBtnText}>¥299/年</Text>
          </View>
        </Pressable>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { num: '3', label: '报价审核' },
            { num: '12', label: '材料收藏' },
            { num: '8', label: '案例收藏' },
          ].map((s) => (
            <View key={s.label} style={styles.statItem}>
              <Text style={styles.statNum}>{s.num}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* My project */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>我的装修</Text>
        </View>
        <View style={styles.projectCard}>
          <View style={styles.projectHeader}>
            <View style={styles.projectBadge}>
              <Text style={styles.projectBadgeText}>施工中</Text>
            </View>
            <Text style={styles.projectDay}>第28天</Text>
          </View>
          <Text style={styles.projectTitle}>朝阳区 90㎡ 三居室改造</Text>
          <Text style={styles.projectSub}>现代简约 · 全包 12.8万</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '47%' }]} />
          </View>
          <View style={styles.projectFooter}>
            <Text style={styles.projectProgress}>进度 47%</Text>
            <Pressable onPress={() => router.push('/construction')}>
              <Text style={styles.projectLink}>查看详情 ›</Text>
            </Pressable>
          </View>
        </View>

        {/* Menu list */}
        <View style={styles.menuSection}>
          {MENU_ITEMS.map((item, i) => (
            <Pressable
              key={item.title}
              style={[styles.menuItem, i > 0 && styles.menuBorder]}
              onPress={() => item.route ? router.push(item.route) : null}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSub}>{item.sub}</Text>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingTop: Spacing.lg,
  },
  headerTitle: { ...Typography.displayLg, color: Colors.ink },
  gear: { fontSize: 22 },
  profileHeader: { alignItems: 'center', paddingTop: Spacing.lg, gap: Spacing.xs },
  avatar: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { ...Typography.displaySm, color: Colors.onPrimary },
  userName: { ...Typography.titleMd, color: Colors.ink },
  userMeta: { ...Typography.bodySm, color: Colors.muted },
  proCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: '#f3eeff', borderRadius: Rounded.md,
    padding: Spacing.base,
  },
  proCrown: { fontSize: 24 },
  proTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '600' },
  proSub: { ...Typography.badge, color: Colors.muted },
  proBtn: {
    backgroundColor: Colors.proColor, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs,
  },
  proBtnText: { ...Typography.buttonSm, color: Colors.onPrimary },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    paddingHorizontal: Spacing.xl, paddingTop: Spacing.lg,
  },
  statItem: { alignItems: 'center', gap: 2 },
  statNum: { ...Typography.titleMd, color: Colors.ink },
  statLabel: { ...Typography.badge, color: Colors.muted },
  sectionHeader: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  projectCard: {
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.base,
  },
  projectHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  projectBadge: {
    backgroundColor: '#fff5eb', borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2,
  },
  projectBadgeText: { ...Typography.badge, color: '#e07912', fontWeight: '600' },
  projectDay: { ...Typography.badge, color: Colors.muted },
  projectTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '600', marginTop: Spacing.sm },
  projectSub: { ...Typography.badge, color: Colors.muted, marginTop: 2 },
  progressBarBg: {
    height: 6, borderRadius: 3, backgroundColor: Colors.hairlineSoft, marginTop: Spacing.md,
  },
  progressBarFill: { height: 6, borderRadius: 3, backgroundColor: Colors.primary },
  projectFooter: {
    flexDirection: 'row', justifyContent: 'space-between',
    marginTop: Spacing.sm,
  },
  projectProgress: { ...Typography.badge, color: Colors.body },
  projectLink: { ...Typography.badge, color: Colors.primary },
  menuSection: {
    marginHorizontal: Spacing.base, marginTop: Spacing.sm,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    padding: Spacing.base,
  },
  menuBorder: { borderTopWidth: 1, borderTopColor: Colors.hairlineSoft },
  menuIcon: { fontSize: 20 },
  menuTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  menuSub: { ...Typography.badge, color: Colors.muted, marginTop: 2 },
  menuArrow: { fontSize: 20, color: Colors.muted },
  spacer: { height: 24 },
});
