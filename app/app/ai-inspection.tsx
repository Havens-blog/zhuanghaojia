import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

interface CheckItem {
  title: string;
  desc: string;
  status: 'pass' | 'alert' | 'pending';
}

const CHECKS: CheckItem[] = [
  { title: '瓷砖平整度', desc: '已通过 · 2m靠尺偏差＜2mm', status: 'pass' },
  { title: '缝隙均匀度', desc: '已通过 · 缝宽均匀一致', status: 'pass' },
  { title: '表面裂缝检测', desc: '发现1处微裂纹（厨房墙砖转角）', status: 'alert' },
  { title: '防水涂刷均匀度', desc: '等待拍照检测', status: 'pending' },
  { title: '地漏坡度方向', desc: '等待拍照检测', status: 'pending' },
];

export default function AiInspectionScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>AI施工验收</Text>
        </View>

        {/* Node info */}
        <View style={styles.nodeCard}>
          <View style={styles.nodeBadge}>
            <Text style={styles.nodeBadgeText}>当前验收节点</Text>
          </View>
          <Text style={styles.nodeTitle}>泥瓦工程 · 厨卫贴砖</Text>
          <Text style={styles.nodeSub}>请按照以下项目逐一拍照验收</Text>
        </View>

        {/* Checklist */}
        <View style={styles.checklist}>
          {CHECKS.map((item, i) => (
            <View key={i} style={[styles.checkItem, i > 0 && styles.checkBorder]}>
              {item.status === 'pass' && <Text style={styles.checkPass}>✓</Text>}
              {item.status === 'alert' && <Text style={styles.checkAlert}>⚠</Text>}
              {item.status === 'pending' && <Text style={styles.checkPending}>○</Text>}
              <View style={{ flex: 1 }}>
                <Text style={styles.checkTitle}>{item.title}</Text>
                <Text style={[
                  styles.checkDesc,
                  item.status === 'alert' && { color: '#e07912' },
                  item.status === 'pending' && { color: Colors.muted },
                ]}>
                  {item.desc}
                </Text>
              </View>
              <View style={[
                styles.statusBadge,
                item.status === 'pass' && { backgroundColor: '#edfcf0' },
                item.status === 'alert' && { backgroundColor: '#fff5eb' },
                item.status === 'pending' && { backgroundColor: Colors.surfaceSoft },
              ]}>
                <Text style={[
                  styles.statusText,
                  item.status === 'pass' && { color: '#008a05' },
                  item.status === 'alert' && { color: '#e07912' },
                  item.status === 'pending' && { color: Colors.muted },
                ]}>
                  {item.status === 'pass' ? '合格' : item.status === 'alert' ? '需关注' : '待检'}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Self-check guide */}
        <View style={styles.selfCheckCard}>
          <View style={styles.scHeader}>
            <Text style={{ fontSize: 18 }}>🔨</Text>
            <Text style={styles.scTitle}>空鼓自查指引</Text>
            <View style={styles.scTag}>
              <Text style={styles.scTagText}>需人工</Text>
            </View>
          </View>
          <Text style={styles.scDesc}>空鼓无法通过照片检测，请按以下步骤自查：</Text>
          <View style={styles.scSteps}>
            <Text style={styles.scStep}>1. 用空鼓锤（或金属勺子）轻敲瓷砖表面</Text>
            <Text style={styles.scStep}>2. 声音清脆 = 粘贴牢固；声音沉闷 = 可能空鼓</Text>
            <Text style={styles.scStep}>3. 标记空鼓位置，记录自查结果</Text>
          </View>
          <Pressable style={styles.scBtn} onPress={() => Alert.alert('记录', '自查结果已记录')}>
            <Text style={styles.scBtnText}>记录自查结果</Text>
          </Pressable>
        </View>

        {/* Pro service */}
        <Pressable style={styles.proServiceCard} onPress={() => Alert.alert('预约', '专业验房服务预约功能开发中')}>
          <Text style={{ fontSize: 24 }}>👷</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.proServiceTitle}>专业验房服务</Text>
            <Text style={styles.proServiceSub}>持证验房师上门 · 含空鼓检测</Text>
          </View>
          <Text style={styles.proServicePrice}>¥299/次</Text>
        </Pressable>

        {/* Actions */}
        <View style={styles.actionRow}>
          <Pressable style={styles.secondaryBtn} onPress={() => Alert.alert('整改单', '整改单已生成')}>
            <Text style={styles.secondaryBtnText}>生成整改单</Text>
          </Pressable>
          <Pressable style={styles.primaryBtn} onPress={() => Alert.alert('检测', '请对下一个项目拍照检测')}>
            <Text style={styles.primaryBtnText}>📷 继续检测</Text>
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
  nodeCard: {
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.lg, gap: Spacing.xs,
  },
  nodeBadge: {
    backgroundColor: Colors.primary + '15', borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2, alignSelf: 'flex-start',
  },
  nodeBadgeText: { ...Typography.badge, color: Colors.primary, fontWeight: '600' },
  nodeTitle: { ...Typography.titleMd, color: Colors.ink },
  nodeSub: { ...Typography.bodySm, color: Colors.muted },
  checklist: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    borderWidth: 1, borderColor: Colors.hairlineSoft,
    borderRadius: Rounded.md, overflow: 'hidden',
  },
  checkItem: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    padding: Spacing.base,
  },
  checkBorder: { borderTopWidth: 1, borderTopColor: Colors.hairlineSoft },
  checkPass: { fontSize: 16, color: '#008a05', fontWeight: '700' },
  checkAlert: { fontSize: 16, color: '#e07912' },
  checkPending: { fontSize: 16, color: Colors.hairline },
  checkTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  checkDesc: { ...Typography.badge, color: Colors.body },
  statusBadge: { borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  statusText: { ...Typography.badge, fontWeight: '600' },
  selfCheckCard: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: '#fffbe6', borderRadius: Rounded.md,
    padding: Spacing.base, gap: Spacing.sm,
  },
  scHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  scTitle: { ...Typography.titleSm, color: Colors.ink, fontSize: 14, flex: 1 },
  scTag: { backgroundColor: '#fff5eb', borderRadius: Rounded.full, paddingHorizontal: Spacing.sm, paddingVertical: 1 },
  scTagText: { ...Typography.badge, color: '#e07912', fontSize: 9 },
  scDesc: { ...Typography.bodySm, color: Colors.body },
  scSteps: { gap: Spacing.xs, paddingLeft: Spacing.sm },
  scStep: { ...Typography.bodySm, color: Colors.body },
  scBtn: {
    backgroundColor: Colors.canvas, borderRadius: Rounded.sm,
    borderWidth: 1, borderColor: Colors.ink,
    paddingVertical: Spacing.sm, alignItems: 'center', marginTop: Spacing.sm,
  },
  scBtnText: { ...Typography.buttonSm, color: Colors.ink },
  proServiceCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.base,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.base,
  },
  proServiceTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  proServiceSub: { ...Typography.badge, color: Colors.muted },
  proServicePrice: { ...Typography.titleMd, color: Colors.ink, fontSize: 14 },
  actionRow: {
    flexDirection: 'row', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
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
