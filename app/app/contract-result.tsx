import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

const RISKS = [
  { title: '预付款比例过高', desc: '合同约定开工前支付60%，行业标准建议不超过30%', tag: '霸王条款', color: '#ff385c' },
  { title: '材料替换无约定', desc: '"或同等档次材料"表述模糊，施工方可随意替换', tag: '风险条款', color: '#ff385c' },
  { title: '单方免责条款', desc: '"因不可抗力导致的延期不承担责任"范围过宽', tag: '霸王条款', color: '#ff385c' },
  { title: '质保期低于法定标准', desc: '合同约定质保1年，法定最低保修期为2年', tag: '保障缺失', color: '#e07912' },
  { title: '验收标准未约定', desc: '合同未明确竣工验收的具体标准和流程', tag: '保障缺失', color: '#e07912' },
];

export default function ContractResultScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>审查结果</Text>
        </View>

        {/* Safety score */}
        <View style={styles.scoreCard}>
          <Text style={styles.scoreNum}>38</Text>
          <Text style={styles.scoreUnit}>/100</Text>
          <Text style={styles.scoreLabel}>合同安全度 · 风险较高</Text>
          <Text style={styles.scoreSummary}>
            发现 <Text style={styles.bold}>3条霸王条款</Text> · <Text style={styles.bold}>2项保障缺失</Text> · 建议修改后再签
          </Text>
        </View>

        {/* Risk items */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>⚠ 风险条款</Text>
        </View>
        <View style={styles.issuesCard}>
          {RISKS.map((item, i) => (
            <View key={i} style={[styles.issueItem, i > 0 && styles.issueBorder]}>
              <Text style={[styles.issueIcon, { color: item.color }]}>⚠</Text>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.issueTitle}>{item.title}</Text>
                <Text style={styles.issueDesc}>{item.desc}</Text>
              </View>
              <View style={[styles.issueTag, { backgroundColor: `${item.color}12` }]}>
                <Text style={[styles.issueTagText, { color: item.color }]}>{item.tag}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actionRow}>
          <Pressable style={styles.secondaryBtn} onPress={() => Alert.alert('分享', '合同审查结果分享功能开发中')}>
            <Text style={styles.secondaryBtnText}>分享给律师</Text>
          </Pressable>
          <Pressable style={styles.primaryBtn} onPress={() => Alert.alert('修改建议', 'AI修改建议生成中')}>
            <Text style={styles.primaryBtnText}>生成修改建议</Text>
          </Pressable>
        </View>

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
  scoreCard: {
    marginHorizontal: Spacing.base, alignItems: 'center',
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.xl,
  },
  scoreNum: { ...Typography.displayXl, color: '#ff385c', fontSize: 56, fontWeight: '700' },
  scoreUnit: { ...Typography.titleMd, color: Colors.muted, marginTop: -8 },
  scoreLabel: { ...Typography.bodySm, color: Colors.body, marginTop: Spacing.xs },
  scoreSummary: { ...Typography.bodySm, color: Colors.body, textAlign: 'center', marginTop: Spacing.md, lineHeight: 20 },
  bold: { fontWeight: '600', color: Colors.ink },
  sectionHeader: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  issuesCard: {
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.canvas, borderRadius: Rounded.md,
    borderWidth: 1, borderColor: Colors.hairlineSoft, overflow: 'hidden',
  },
  issueItem: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, padding: Spacing.base,
  },
  issueBorder: { borderTopWidth: 1, borderTopColor: Colors.hairlineSoft },
  issueIcon: { fontSize: 16, marginTop: 2 },
  issueTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  issueDesc: { ...Typography.badge, color: Colors.muted, lineHeight: 16 },
  issueTag: { borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  issueTagText: { ...Typography.badge, fontWeight: '600' },
  actionRow: {
    flexDirection: 'row', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.xl,
  },
  secondaryBtn: {
    flex: 1, backgroundColor: Colors.canvas, borderRadius: Rounded.sm,
    borderWidth: 1, borderColor: Colors.ink,
    paddingVertical: Spacing.md, alignItems: 'center',
  },
  secondaryBtnText: { ...Typography.buttonSm, color: Colors.ink },
  primaryBtn: {
    flex: 1, backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingVertical: Spacing.md, alignItems: 'center',
  },
  primaryBtnText: { ...Typography.buttonSm, color: Colors.onPrimary },
  spacer: { height: 40 },
});
