import {
  View, Text, Pressable, ScrollView, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded, Shadows } from '../../src/theme/tokens';

const RECENT_ITEMS = [
  {
    id: '1', badge: '风险', badgeColor: '#ff385c',
    title: '李工长报价单', meta: '3天前 · 发现4个问题',
  },
  {
    id: '2', badge: '正常', badgeColor: '#008a05',
    title: '张师傅水电报价', meta: '1周前 · 整体合理',
  },
];

export default function ReviewScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>审核</Text>
        </View>
        <Text style={styles.subtitle}>报价审核 · 合同审查 · 材料比价</Text>

        {/* Upload entry */}
        <Pressable
          style={styles.uploadCard}
          onPress={() => router.push('/quote-upload')}
        >
          <Text style={styles.uploadIcon}>📋</Text>
          <Text style={styles.uploadTitle}>上传报价单，AI帮你审</Text>
          <Text style={styles.uploadSub}>
            识别增项 · 标注不合理收费 · 一键谈判要点
          </Text>
        </Pressable>

        {/* Quick tools */}
        <View style={styles.toolRow}>
          <Pressable
            style={styles.toolBtn}
            onPress={() => router.push('/contract-upload')}
          >
            <View style={[styles.toolIcon, { backgroundColor: '#7c3aed12' }]}>
              <Text style={{ fontSize: 20 }}>📊</Text>
            </View>
            <Text style={styles.toolLabel}>合同审查</Text>
            <Text style={styles.proTag}>PRO</Text>
          </Pressable>
          <Pressable
            style={styles.toolBtn}
            onPress={() => router.push('/material-search')}
          >
            <View style={[styles.toolIcon, { backgroundColor: '#008a0512' }]}>
              <Text style={{ fontSize: 20 }}>💰</Text>
            </View>
            <Text style={styles.toolLabel}>材料比价</Text>
          </Pressable>
        </View>

        {/* Tips */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 审核小贴士</Text>
          <View style={styles.tipsList}>
            <Text style={styles.tipItem}>• 尽量上传完整报价单，AI识别更准确</Text>
            <Text style={styles.tipItem}>• 包含材料品牌、型号、单价、数量、人工费</Text>
            <Text style={styles.tipItem}>• 水电改造等隐蔽工程建议单独拍照上传</Text>
          </View>
        </View>

        {/* Recent reviews */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>最近审核</Text>
        </View>
        {RECENT_ITEMS.map((item) => (
          <Pressable key={item.id} style={styles.recentItem} onPress={() => router.push('/quote-result')}>
            <View style={[styles.recentBadge, { backgroundColor: `${item.badgeColor}15` }]}>
              <Text style={[styles.recentBadgeText, { color: item.badgeColor }]}>
                {item.badge}
              </Text>
            </View>
            <View style={styles.recentInfo}>
              <Text style={styles.recentTitle}>{item.title}</Text>
              <Text style={styles.recentMeta}>{item.meta}</Text>
            </View>
            <Text style={styles.recentArrow}>›</Text>
          </Pressable>
        ))}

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
  uploadCard: {
    marginHorizontal: Spacing.base,
    marginTop: Spacing.lg,
    backgroundColor: Colors.surfaceSoft,
    borderRadius: Rounded.md,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  uploadIcon: { fontSize: 36, marginBottom: Spacing.xs },
  uploadTitle: { ...Typography.titleMd, color: Colors.ink },
  uploadSub: { ...Typography.bodySm, color: Colors.muted, textAlign: 'center' },
  toolRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.base,
    gap: Spacing.base,
    marginTop: Spacing.base,
  },
  toolBtn: {
    flex: 1,
    backgroundColor: Colors.surfaceSoft,
    borderRadius: Rounded.md,
    padding: Spacing.base,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  toolIcon: {
    width: 44, height: 44,
    borderRadius: Rounded.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolLabel: { ...Typography.caption, color: Colors.body },
  proTag: {
    position: 'absolute', top: 6, right: 8,
    ...Typography.badge, color: Colors.proColor, fontSize: 9, fontWeight: '700',
  },
  tipsCard: {
    marginHorizontal: Spacing.base,
    marginTop: Spacing.lg,
    backgroundColor: '#fffbe6',
    borderRadius: Rounded.md,
    padding: Spacing.base,
    gap: Spacing.sm,
  },
  tipsTitle: { ...Typography.titleSm, color: Colors.ink, fontSize: 14 },
  tipsList: { gap: Spacing.xs },
  tipItem: { ...Typography.bodySm, color: Colors.body, lineHeight: 20 },
  sectionHeader: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hairlineSoft,
    gap: Spacing.md,
  },
  recentBadge: {
    borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  recentBadgeText: { ...Typography.badge, fontWeight: '600' },
  recentInfo: { flex: 1 },
  recentTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  recentMeta: { ...Typography.badge, color: Colors.muted, marginTop: 2 },
  recentArrow: { fontSize: 20, color: Colors.muted },
  spacer: { height: 24 },
});
