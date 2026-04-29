import { useState, useEffect } from 'react';
import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { useRenderFlowStore } from '../src/stores';
import { fetchCases } from '../src/lib/api-cases';
import type { CaseListItem } from '../src/lib/api-types';

const STYLES = [
  { name: '现代简约', c1: '#f8e8e0' },
  { name: '日式原木', c1: '#e8f0e4' },
  { name: '新中式', c1: '#f0e8d8' },
  { name: '轻奢', c1: '#e8e4f0' },
  { name: '北欧', c1: '#e4eef0' },
  { name: '法式', c1: '#f0ece4' },
  { name: '工业风', c1: '#e8e4e0' },
  { name: '极简白', c1: '#f4f4f4' },
];

export default function RenderStyleScreen() {
  const router = useRouter();
  const { roomType, photoUris, setStyle, setGenCount: setStoreGenCount } = useRenderFlowStore();
  const [selectedStyle, setSelectedStyle] = useState('现代简约');
  const [genCount, setGenCount] = useState(4);
  const [refCases, setRefCases] = useState<CaseListItem[]>([]);

  useEffect(() => {
    fetchCases({ limit: 5 }).then((res) => setRefCases(res.items));
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>选择风格</Text>
        </View>

        {/* Steps */}
        <View style={styles.stepsBar}>
          <View style={styles.stepItem}>
            <View style={styles.stepNumDone}><Text style={styles.stepNumDoneText}>✓</Text></View>
            <Text style={styles.stepTextDone}>上传照片</Text>
          </View>
          <View style={styles.stepLineDone} />
          <View style={styles.stepItem}>
            <View style={styles.stepNumActive}><Text style={styles.stepNumText}>2</Text></View>
            <Text style={styles.stepTextActive}>选风格</Text>
          </View>
          <View style={styles.stepLine} />
          <View style={styles.stepItem}>
            <View style={styles.stepNum}><Text style={styles.stepNumTextMuted}>3</Text></View>
            <Text style={styles.stepText}>生成</Text>
          </View>
        </View>

        {/* Uploaded thumb */}
        <View style={styles.thumbRow}>
          {photoUris.length > 0 ? (
            <Image source={{ uri: photoUris[0] }} style={styles.thumbImg} />
          ) : (
            <View style={styles.thumbImg} />
          )}
          <View style={{ flex: 1 }}>
            <Text style={styles.thumbInfo}>{roomType || '客厅'} · 已上传{photoUris.length || 1}张照片</Text>
          </View>
          <Pressable onPress={() => router.push('/render-upload')}>
            <Text style={styles.thumbChange}>更换 ›</Text>
          </Pressable>
        </View>

        {/* Style grid */}
        <Text style={styles.sectionTitle}>选择装修风格</Text>
        <View style={styles.styleGrid}>
          {STYLES.map((s) => (
            <Pressable
              key={s.name}
              style={[styles.styleItem, selectedStyle === s.name && styles.styleSelected]}
              onPress={() => setSelectedStyle(s.name)}
            >
              <View style={[styles.styleImg, { backgroundColor: s.c1 }]} />
              <Text style={[styles.styleName, selectedStyle === s.name && { color: Colors.primary }]}>
                {s.name}
              </Text>
              {selectedStyle === s.name && (
                <Text style={styles.styleCheck}>✓</Text>
              )}
            </Pressable>
          ))}
        </View>

        {/* Reference cases */}
        <View style={styles.refHeader}>
          <Text style={styles.sectionTitle}>或从案例中选</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.refScroll}>
          {refCases.map((c) => {
            const styleColor = STYLES.find(s => s.name === c.style);
            return (
            <Pressable key={c.id} style={[styles.refCard, selectedStyle === c.style && styles.refSelected]}
              onPress={() => setSelectedStyle(c.style)}>
              <View style={[styles.refImg, { backgroundColor: styleColor?.c1 || '#f4f4f4' }]} />
              <View style={{ padding: Spacing.sm }}>
                {selectedStyle === c.style && <Text style={styles.refTag}>已选</Text>}
                <Text style={styles.refTitle}>{c.title}</Text>
                <Text style={styles.refPrice}>{(c.total_cost / 10000).toFixed(1)}万</Text>
              </View>
            </Pressable>
            );
          })}
        </ScrollView>

        {/* Gen count */}
        <View style={styles.genRow}>
          <Text style={styles.genLabel}>生成方案数</Text>
          <View style={styles.genBtns}>
            {[3, 4, 8].map((n) => (
              <Pressable
                key={n}
                style={[styles.genBtn, genCount === n && styles.genBtnActive]}
                onPress={() => n !== 8 && setGenCount(n)}
              >
                <Text style={[styles.genBtnText, genCount === n && { color: Colors.onPrimary }]}>
                  {n}张
                </Text>
                {n === 8 && <Text style={styles.genPro}>PRO</Text>}
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable
          style={styles.primaryBtn}
          onPress={() => {
            setStyle(selectedStyle);
            setStoreGenCount(genCount);
            router.push('/render-generating');
          }}
        >
          <Text style={styles.primaryBtnText}>🎨 开始生成效果图</Text>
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
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  stepsBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, gap: Spacing.xs,
  },
  stepItem: { alignItems: 'center', gap: 4 },
  stepNumDone: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center',
  },
  stepNumDoneText: { ...Typography.badge, color: Colors.onPrimary, fontWeight: '700' },
  stepNumActive: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center',
  },
  stepNumText: { ...Typography.badge, color: Colors.onPrimary, fontWeight: '700' },
  stepNum: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: Colors.hairlineSoft, justifyContent: 'center', alignItems: 'center',
  },
  stepNumTextMuted: { ...Typography.badge, color: Colors.muted },
  stepTextDone: { ...Typography.badge, color: Colors.primary },
  stepTextActive: { ...Typography.badge, color: Colors.primary, fontWeight: '600' },
  stepText: { ...Typography.badge, color: Colors.muted },
  stepLineDone: { flex: 1, height: 2, backgroundColor: Colors.primary, marginHorizontal: Spacing.xs },
  stepLine: { flex: 1, height: 2, backgroundColor: Colors.hairlineSoft, marginHorizontal: Spacing.xs },
  thumbRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.sm,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.md,
  },
  thumbImg: { width: 48, height: 36, borderRadius: Rounded.xs, backgroundColor: '#f5f0eb' },
  thumbInfo: { ...Typography.bodySm, color: Colors.ink },
  thumbChange: { ...Typography.bodySm, color: Colors.primary },
  sectionTitle: {
    ...Typography.titleMd, color: Colors.ink, fontSize: 15,
    paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm,
  },
  styleGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: Spacing.base, gap: Spacing.sm,
  },
  styleItem: {
    width: '23%', alignItems: 'center', gap: 4,
    borderRadius: Rounded.md, overflow: 'hidden',
    borderWidth: 1.5, borderColor: 'transparent',
  },
  styleSelected: { borderColor: Colors.primary },
  styleImg: { width: '100%', height: 64 },
  styleName: { ...Typography.badge, color: Colors.body, marginBottom: Spacing.xs },
  styleCheck: {
    position: 'absolute', top: 4, right: 4,
    backgroundColor: Colors.primary, borderRadius: 10,
    width: 18, height: 18, textAlign: 'center',
    ...Typography.badge, color: Colors.onPrimary, lineHeight: 18,
  },
  refHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end',
    paddingRight: Spacing.base,
  },
  refMore: { ...Typography.bodySm, color: Colors.muted, paddingBottom: Spacing.sm },
  refScroll: { paddingHorizontal: Spacing.base, gap: Spacing.base },
  refCard: {
    width: 160, borderRadius: Rounded.md, overflow: 'hidden',
    borderWidth: 1, borderColor: Colors.hairlineSoft,
  },
  refSelected: { borderColor: Colors.primary, borderWidth: 1.5 },
  refImg: { height: 80 },
  refTag: {
    ...Typography.badge, color: Colors.primary, fontWeight: '600',
    backgroundColor: '#fff0f3', borderRadius: Rounded.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 1, alignSelf: 'flex-start',
  },
  refTitle: { ...Typography.badge, color: Colors.ink, fontWeight: '500' },
  refPrice: { ...Typography.badge, color: Colors.ink, fontWeight: '600', marginTop: 2 },
  genRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingTop: Spacing.xl,
  },
  genLabel: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  genBtns: { flexDirection: 'row', gap: Spacing.sm },
  genBtn: {
    borderRadius: Rounded.full, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs,
    backgroundColor: Colors.surfaceSoft,
  },
  genBtnActive: { backgroundColor: Colors.primary },
  genBtnText: { ...Typography.badge, color: Colors.ink },
  genPro: { ...Typography.badge, color: Colors.proColor, fontSize: 8 },
  primaryBtn: {
    marginHorizontal: Spacing.base, marginTop: Spacing.xl, marginBottom: Spacing.lg,
    backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingVertical: Spacing.md + 2, alignItems: 'center',
  },
  primaryBtnText: { ...Typography.buttonMd, color: Colors.onPrimary },
  spacer: { height: 20 },
});
