import {
  View, Text, Pressable, ScrollView, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded, Shadows } from '../src/theme/tokens';

const RECENT = [
  { id: '1', badge: '风险', color: '#ff385c', title: '李工长报价单', meta: '3天前 · 发现4个问题' },
  { id: '2', badge: '正常', color: '#008a05', title: '张师傅水电报价', meta: '1周前 · 整体合理' },
];

export default function QuoteUploadScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        {/* Nav header */}
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>AI报价审核</Text>
        </View>

        <Text style={styles.desc}>
          上传装修公司报价单，AI自动识别不合理项、漏项和高价项
        </Text>

        {/* Upload area */}
        <Pressable style={styles.uploadArea} onPress={() => router.push('/quote-analyzing')}>
          <Text style={styles.uploadIcon}>📷</Text>
          <Text style={styles.uploadTitle}>拍照上传报价单</Text>
          <Text style={styles.uploadSub}>支持 PDF / 图片 / Excel 格式</Text>
          <View style={styles.uploadBtn}>
            <Text style={styles.uploadBtnText}>点击上传</Text>
          </View>
        </Pressable>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>或者</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Manual entries */}
        <Pressable style={styles.manualItem} onPress={() => router.push('/quote-analyzing')}>
          <Text style={styles.manualIcon}>📝</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.manualTitle}>手动输入项目</Text>
            <Text style={styles.manualSub}>逐项输入报价明细</Text>
          </View>
          <Text style={styles.manualArrow}>›</Text>
        </Pressable>
        <Pressable style={styles.manualItem} onPress={() => router.push('/quote-result')}>
          <Text style={styles.manualIcon}>💾</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.manualTitle}>历史报价单</Text>
            <Text style={styles.manualSub}>从已保存的报价单中选择</Text>
          </View>
          <Text style={styles.manualArrow}>›</Text>
        </Pressable>

        {/* Tips */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 审核小贴士</Text>
          <Text style={styles.tipItem}>• 尽量上传完整报价单，AI识别更准确</Text>
          <Text style={styles.tipItem}>• 包含材料品牌、型号、单价、数量、人工费</Text>
          <Text style={styles.tipItem}>• 水电改造等隐蔽工程建议单独拍照上传</Text>
        </View>

        {/* Recent */}
        <Text style={styles.sectionTitle}>最近审核</Text>
        {RECENT.map((item) => (
          <Pressable key={item.id} style={styles.recentItem} onPress={() => router.push('/quote-result')}>
            <View style={[styles.recentBadge, { backgroundColor: `${item.color}15` }]}>
              <Text style={[styles.recentBadgeText, { color: item.color }]}>{item.badge}</Text>
            </View>
            <View style={{ flex: 1 }}>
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
  navBar: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  desc: { ...Typography.bodySm, color: Colors.muted, paddingHorizontal: Spacing.base },
  uploadArea: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.xl, alignItems: 'center', gap: Spacing.xs,
  },
  uploadIcon: { fontSize: 40, marginBottom: Spacing.sm },
  uploadTitle: { ...Typography.titleMd, color: Colors.ink },
  uploadSub: { ...Typography.bodySm, color: Colors.muted },
  uploadBtn: {
    marginTop: Spacing.md,
    backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md,
  },
  uploadBtnText: { ...Typography.buttonMd, color: Colors.onPrimary },
  divider: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginVertical: Spacing.lg,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.hairlineSoft },
  dividerText: { ...Typography.bodySm, color: Colors.muted },
  manualItem: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.hairlineSoft,
  },
  manualIcon: { fontSize: 24 },
  manualTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  manualSub: { ...Typography.badge, color: Colors.muted },
  manualArrow: { fontSize: 20, color: Colors.muted },
  tipsCard: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: '#fffbe6', borderRadius: Rounded.md,
    padding: Spacing.base, gap: Spacing.xs,
  },
  tipsTitle: { ...Typography.titleSm, color: Colors.ink, fontSize: 14, marginBottom: Spacing.xs },
  tipItem: { ...Typography.bodySm, color: Colors.body, lineHeight: 20 },
  sectionTitle: {
    ...Typography.titleMd, color: Colors.ink, fontSize: 15,
    paddingHorizontal: Spacing.base, paddingTop: Spacing.xl, paddingBottom: Spacing.sm,
  },
  recentItem: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.hairlineSoft,
  },
  recentBadge: { borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  recentBadgeText: { ...Typography.badge, fontWeight: '600' },
  recentTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  recentMeta: { ...Typography.badge, color: Colors.muted, marginTop: 2 },
  recentArrow: { fontSize: 20, color: Colors.muted },
  spacer: { height: 40 },
});
