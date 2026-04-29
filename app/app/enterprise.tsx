import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

const SCORES = [
  { num: '92', label: '经营健康', color: '#008a05' },
  { num: '4.8', label: '业主评价', color: Colors.ink },
  { num: '23', label: '完工项目', color: Colors.ink },
  { num: '0', label: '法律纠纷', color: '#008a05' },
];

const DETAILS = [
  { label: '注册资本', value: '50万元' },
  { label: '经营异常', value: '无记录', ok: true },
  { label: '行政处罚', value: '无记录', ok: true },
  { label: '数据来源', value: '天眼查 · 更新于3天前', muted: true },
];

export default function EnterpriseScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>装企查询</Text>
        </View>

        {/* Search bar */}
        <Pressable style={styles.searchBar} onPress={() => Alert.alert('搜索', '装企搜索功能开发中')}>
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>搜索装修公司名称...</Text>
        </Pressable>

        {/* Enterprise card */}
        <View style={styles.enterpriseCard}>
          <View style={styles.ecHeader}>
            <View style={styles.ecLogo}>
              <Text style={styles.ecLogoText}>王</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.ecName}>王工长装修团队</Text>
              <Text style={styles.ecMeta}>个体工商户 · 北京朝阳区 · 成立3年</Text>
            </View>
            <Text style={{ fontSize: 14 }}>🟢 正常</Text>
          </View>

          {/* Scores */}
          <View style={styles.scoresRow}>
            {SCORES.map((s) => (
              <View key={s.label} style={styles.scoreItem}>
                <Text style={[styles.scoreNum, { color: s.color }]}>{s.num}</Text>
                <Text style={styles.scoreLabel}>{s.label}</Text>
              </View>
            ))}
          </View>

          {/* Detail rows */}
          <View style={styles.detailSection}>
            {DETAILS.map((d, i) => (
              <View key={d.label} style={[styles.detailRow, i > 0 && styles.detailBorder]}>
                <Text style={styles.detailLabel}>{d.label}</Text>
                <Text style={[
                  styles.detailValue,
                  d.ok && { color: '#008a05' },
                  d.muted && { color: Colors.muted },
                ]}>
                  {d.value}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Warning card */}
        <View style={styles.warningCard}>
          <View style={styles.wcHeader}>
            <Text style={styles.wcIcon}>⚠</Text>
            <Text style={styles.wcTitle}>近期跑路预警</Text>
          </View>
          <Text style={styles.wcText}>
            2024年全国超 <Text style={styles.bold}>105家</Text> 装企破产/跑路，北京某整装平台涉及 <Text style={styles.bold}>1.8亿元</Text> 预付款损失。
          </Text>
          <Text style={styles.wcTip}>签约前务必查询装企经营状况，预付款不超过30%</Text>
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
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.full,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  searchIcon: { fontSize: 16 },
  searchPlaceholder: { ...Typography.bodySm, color: Colors.muted },
  enterpriseCard: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: Colors.canvas, borderRadius: Rounded.md,
    borderWidth: 1, borderColor: Colors.hairlineSoft,
    padding: Spacing.lg,
  },
  ecHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  ecLogo: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center',
  },
  ecLogoText: { ...Typography.titleMd, color: Colors.onPrimary },
  ecName: { ...Typography.titleMd, color: Colors.ink, fontSize: 15 },
  ecMeta: { ...Typography.badge, color: Colors.muted },
  scoresRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    paddingVertical: Spacing.lg, marginTop: Spacing.md,
    borderTopWidth: 1, borderTopColor: Colors.hairlineSoft,
    borderBottomWidth: 1, borderBottomColor: Colors.hairlineSoft,
  },
  scoreItem: { alignItems: 'center', gap: 2 },
  scoreNum: { ...Typography.titleMd, fontSize: 18, fontWeight: '700' },
  scoreLabel: { ...Typography.badge, color: Colors.muted },
  detailSection: { marginTop: Spacing.md },
  detailRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  detailBorder: { borderTopWidth: 1, borderTopColor: Colors.hairlineSoft },
  detailLabel: { ...Typography.bodySm, color: Colors.muted },
  detailValue: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  warningCard: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: '#fff0f3', borderRadius: Rounded.md,
    padding: Spacing.base,
  },
  wcHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  wcIcon: { fontSize: 16 },
  wcTitle: { ...Typography.titleSm, color: Colors.ink, fontSize: 14 },
  wcText: { ...Typography.bodySm, color: Colors.body, lineHeight: 20 },
  bold: { fontWeight: '600', color: Colors.ink },
  wcTip: { ...Typography.bodySm, color: '#c13515', fontWeight: '500', marginTop: Spacing.sm },
  spacer: { height: 40 },
});
