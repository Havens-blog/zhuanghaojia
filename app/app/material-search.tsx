import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert, TextInput, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState, useEffect, useCallback } from 'react';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { searchMaterials } from '../src/lib/api-materials';
import type { MaterialPrice } from '../src/lib/api-types';

interface MaterialListItem {
  id: number;
  name: string;
  brand: string | null;
  model: string | null;
  specification: string | null;
  prices: MaterialPrice[];
}

export default function MaterialSearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [materials, setMaterials] = useState<MaterialListItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (q: string) => {
    setLoading(true);
    const res = await searchMaterials({ q, limit: 20 });
    setMaterials(res.items);
    setLoading(false);
  }, []);

  useEffect(() => { load(''); }, [load]);

  const onSearch = () => load(query);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>材料比价</Text>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="搜索材料品牌、型号..."
            placeholderTextColor={Colors.muted}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={onSearch}
            returnKeyType="search"
          />
          <Pressable style={styles.scanBtn} onPress={() => Alert.alert('扫码', '扫码比价功能开发中')}>
            <Text style={styles.scanBtnText}>📷</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{query ? `搜索: ${query}` : '热门比价'}</Text>
        </View>

        {loading ? (
          <ActivityIndicator style={{ marginVertical: 32 }} color={Colors.primary} />
        ) : materials.length === 0 ? (
          <Text style={styles.empty}>未找到匹配材料</Text>
        ) : materials.map((mat) => {
          const best = mat.prices.reduce((min, p) => p.price < min ? p.price : min, Infinity);
          const worst = mat.prices.reduce((max, p) => p.price > max ? p.price : max, 0);
          const saveText = worst > best ? `可省 ¥${Math.round(worst - best)}` : '';
          return (
          <View key={mat.id} style={styles.materialCard}>
            <Text style={styles.matBrand}>{mat.brand || mat.name}</Text>
            <Text style={styles.matModel}>{mat.model} {mat.specification}</Text>
            {mat.prices.sort((a, b) => a.price - b.price).map((p) => {
              const isBest = p.price === best;
              const diff = worst > best && !isBest ? `+${Math.round((p.price / best - 1) * 100)}%` : '';
              const isDanger = diff && parseInt(diff) > 30;
              return (
              <View key={p.id} style={styles.priceRow}>
                <Text style={styles.priceChannel}>{p.channel}</Text>
                <Text style={[styles.priceAmount, isBest && styles.priceBest, isDanger && styles.priceDanger]}>
                  ¥{p.price}/{p.unit}
                </Text>
                {isBest && (
                  <View style={styles.bestTag}><Text style={styles.bestTagText}>最低价</Text></View>
                )}
                {diff && <Text style={[styles.diffTag, isDanger && { color: '#ff385c' }]}>{diff}</Text>}
              </View>
              );
            })}
            {saveText && (
            <View style={styles.matActions}>
              <Text style={styles.matSave}>💰 {saveText}</Text>
              <Pressable style={styles.buyBtn} onPress={() => Alert.alert('购买', '即将跳转至电商页面')}>
                <Text style={styles.buyBtnText}>去购买 ›</Text>
              </Pressable>
            </View>
            )}
          </View>
          );
        })}

        <Text style={styles.sourceHint}>📍 价格数据来源于公开渠道 · 仅供参考</Text>
        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  navBar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  searchRow: { flexDirection: 'row', gap: Spacing.sm, paddingHorizontal: Spacing.base, alignItems: 'center' },
  searchInput: { flex: 1, backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.full, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md, ...Typography.bodySm, color: Colors.ink },
  scanBtn: { backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md, paddingHorizontal: Spacing.md, paddingVertical: Spacing.md },
  scanBtnText: { fontSize: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingTop: Spacing.xl, paddingBottom: Spacing.sm },
  sectionTitle: { ...Typography.titleMd, color: Colors.ink },
  empty: { ...Typography.bodySm, color: Colors.muted, textAlign: 'center', marginTop: 32 },
  materialCard: { marginHorizontal: Spacing.base, marginBottom: Spacing.base, backgroundColor: Colors.canvas, borderRadius: Rounded.md, borderWidth: 1, borderColor: Colors.hairlineSoft, padding: Spacing.base },
  matBrand: { ...Typography.titleMd, color: Colors.ink, fontSize: 15 },
  matModel: { ...Typography.badge, color: Colors.muted, marginBottom: Spacing.sm },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xs },
  priceChannel: { ...Typography.bodySm, color: Colors.body, width: 110 },
  priceAmount: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  priceBest: { color: '#008a05', fontWeight: '600' },
  priceDanger: { color: '#ff385c' },
  bestTag: { backgroundColor: '#edfcf0', borderRadius: Rounded.full, paddingHorizontal: 6, paddingVertical: 1 },
  bestTagText: { ...Typography.badge, color: '#008a05', fontSize: 9 },
  diffTag: { ...Typography.badge, color: '#e07912' },
  matActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.hairlineSoft, marginTop: Spacing.sm },
  matSave: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  buyBtn: { backgroundColor: Colors.primary, borderRadius: Rounded.full, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs },
  buyBtnText: { ...Typography.badge, color: Colors.onPrimary },
  sourceHint: { ...Typography.badge, color: Colors.muted, paddingHorizontal: Spacing.base, marginTop: Spacing.sm },
  spacer: { height: 40 },
});
