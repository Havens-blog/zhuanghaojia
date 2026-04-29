import { useRouter } from 'expo-router';
import {
    Pressable, ScrollView, StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Rounded, Spacing, Typography } from '../src/theme/tokens';

const DIMENSIONS = [
  { icon: '⚠', title: '霸王条款识别', desc: '单方面免责、违约金不对等等' },
  { icon: '🔒', title: '缺失保障标注', desc: '质保期限、售后责任、材料标准等' },
  { icon: '💰', title: '付款节点审查', desc: '预付款比例、尾款留存等' },
  { icon: '📋', title: '材料约定核实', desc: '品牌型号是否明确、是否含"或同等档次"陷阱' },
];

export default function ContractUploadScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>合同审查</Text>
          <View style={styles.proHeaderBadge}>
            <Text style={styles.proHeaderBadgeText}>PRO</Text>
          </View>
        </View>

        <Text style={styles.desc}>
          上传装修合同，AI自动标注霸王条款、缺失保障和风险点
        </Text>

        <Pressable style={styles.uploadArea} onPress={() => {
          if (Platform.OS === 'web') {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*,.pdf,.doc,.docx';
            input.onchange = (e: any) => {
              if (e.target.files?.[0]) router.push('/contract-result?review_id=1');
            };
            input.click();
          } else {
            router.push('/contract-result?review_id=1');
          }
        }}>
          <Text style={styles.uploadIcon}>📋</Text>
          <Text style={styles.uploadTitle}>上传装修合同</Text>
          <Text style={styles.uploadSub}>支持 PDF / 拍照 / 图片格式</Text>
          <View style={styles.uploadBtn}>
            <Text style={styles.uploadBtnText}>点击上传</Text>
          </View>
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>AI审查维度</Text>
        </View>
        {DIMENSIONS.map((dim, i) => (
          <View key={i} style={[styles.dimItem, i > 0 && styles.dimBorder]}>
            <Text style={styles.dimIcon}>{dim.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.dimTitle}>{dim.title}</Text>
              <Text style={styles.dimDesc}>{dim.desc}</Text>
            </View>
          </View>
        ))}

        <Pressable style={styles.proCard} onPress={() => router.push('/login')}>
          <View style={styles.proBadge}>
            <Text style={styles.proBadgeText}>PRO</Text>
          </View>
          <Text style={styles.proText}>合同审查为Pro会员功能，免费版可查看1条示例</Text>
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
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink, flex: 1 },
  proHeaderBadge: {
    backgroundColor: '#f3eeff', borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2,
  },
  proHeaderBadgeText: { ...Typography.badge, color: Colors.proColor, fontWeight: '700' },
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
  sectionHeader: { paddingHorizontal: Spacing.base, paddingTop: Spacing.xl, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  dimItem: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  dimBorder: { borderTopWidth: 1, borderTopColor: Colors.hairlineSoft },
  dimIcon: { fontSize: 18 },
  dimTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  dimDesc: { ...Typography.badge, color: Colors.muted, marginTop: 2 },
  proCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: '#f3eeff', borderRadius: Rounded.md, padding: Spacing.md,
  },
  proBadge: {
    backgroundColor: Colors.proColor, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2,
  },
  proBadgeText: { ...Typography.badge, color: Colors.onPrimary, fontWeight: '700' },
  proText: { ...Typography.bodySm, color: Colors.body, flex: 1 },
  proArrow: { fontSize: 20, color: Colors.muted },
  spacer: { height: 40 },
});
