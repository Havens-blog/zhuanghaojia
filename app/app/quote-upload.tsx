import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Pressable, ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchUserQuotes } from '../src/lib/api-quotes';
import type { Quote } from '../src/lib/api-types';
import { Colors, Rounded, Spacing, Typography } from '../src/theme/tokens';

function formatTimeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 1) return '今天';
  if (days < 7) return `${days}天前`;
  if (days < 30) return `${Math.floor(days / 7)}周前`;
  return `${Math.floor(days / 30)}月前`;
}

export default function QuoteUploadScreen() {
  const router = useRouter();
  const [recent, setRecent] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePickFile = () => {
    if (Platform.OS === 'web') {
      // Create a hidden file input for web
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*,.pdf,.xlsx,.xls';
      input.onchange = (e: any) => {
        const file = e.target.files?.[0];
        if (file) {
          setSelectedFile(file.name);
          // Navigate to analyzing page
          router.push('/quote-analyzing');
        }
      };
      input.click();
    } else {
      // On native, just navigate for now (would use expo-image-picker)
      router.push('/quote-analyzing');
    }
  };

  useEffect(() => {
    let ignore = false;
    fetchUserQuotes().then((res) => {
      if (!ignore) {
        setRecent(res.items.slice(0, 10));
        setLoading(false);
      }
    });
    return () => { ignore = true; };
  }, []);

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
        <Pressable style={styles.uploadArea} onPress={handlePickFile}>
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
        {loading && <ActivityIndicator color={Colors.primary} style={{ marginVertical: 16 }} />}
        {!loading && recent.length === 0 && (
          <Text style={styles.emptyText}>暂无审核记录</Text>
        )}
        {recent.map((item) => (
          <Pressable key={item.id} style={styles.recentItem} onPress={() => router.push('/quote-result')}>
            <View style={[styles.recentBadge, { backgroundColor: '#008a0515' }]}>
              <Text style={[styles.recentBadgeText, { color: '#008a05' }]}>{'报价'}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.recentTitle}>{item.source_name || '未命名报价单'}</Text>
              <Text style={styles.recentMeta}>{formatTimeAgo(item.created_at)}</Text>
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
  emptyText: { ...Typography.bodySm, color: Colors.muted, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md },
  spacer: { height: 40 },
});
