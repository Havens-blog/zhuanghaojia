import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert, TextInput, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState, useEffect, useCallback } from 'react';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { searchEnterprises, fetchEnterpriseDetail } from '../src/lib/api-enterprises';
import type { Enterprise } from '../src/lib/api-types';

export default function EnterpriseScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ id: number; name: string; location: string | null; health_score: number | null; rating: number | null; completed_projects: number }[]>([]);
  const [selected, setSelected] = useState<Enterprise | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (q: string) => {
    setLoading(true);
    setSelected(null);
    const res = await searchEnterprises({ q, limit: 20 });
    setResults(res.items);
    setLoading(false);
  }, []);

  useEffect(() => { load(''); }, [load]);

  const onSearch = () => load(query);

  const selectEnterprise = async (id: number) => {
    const detail = await fetchEnterpriseDetail(id);
    setSelected(detail);
  };

  const ent = selected;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>装企查询</Text>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="搜索装修公司名称..."
            placeholderTextColor={Colors.muted}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={onSearch}
            returnKeyType="search"
          />
        </View>

        {loading ? (
          <ActivityIndicator style={{ marginVertical: 32 }} color={Colors.primary} />
        ) : ent ? (
          <View style={styles.enterpriseCard}>
            <View style={styles.ecHeader}>
              <View style={styles.ecLogo}>
                <Text style={styles.ecLogoText}>{ent.name[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.ecName}>{ent.name}</Text>
                <Text style={styles.ecMeta}>{ent.business_type} · {ent.location} · 成立{ent.established_years}年</Text>
              </View>
              <Text style={{ fontSize: 14 }}>
                {(ent.health_score ?? 0) >= 70 ? '🟢' : (ent.health_score ?? 0) >= 50 ? '🟡' : '🔴'} {(ent.health_score ?? 0) >= 70 ? '正常' : '风险'}
              </Text>
            </View>

            <View style={styles.scoresRow}>
              {[
                { num: String(ent.health_score ?? '-'), label: '经营健康', color: (ent.health_score ?? 0) >= 70 ? '#008a05' : '#e07912' },
                { num: ent.rating?.toFixed(1) ?? '-', label: '业主评价', color: Colors.ink },
                { num: String(ent.completed_projects), label: '完工项目', color: Colors.ink },
                { num: String(ent.lawsuit_count), label: '法律纠纷', color: ent.lawsuit_count > 0 ? '#ff385c' : '#008a05' },
              ].map((s) => (
                <View key={s.label} style={styles.scoreItem}>
                  <Text style={[styles.scoreNum, { color: s.color }]}>{s.num}</Text>
                  <Text style={styles.scoreLabel}>{s.label}</Text>
                </View>
              ))}
            </View>

            <View style={styles.detailSection}>
              {[
                { label: '注册资本', value: ent.registered_capital ?? '-' },
                { label: '经营异常', value: ent.has_business_anomaly ? '⚠ 有记录' : '无记录', ok: !ent.has_business_anomaly },
                { label: '行政处罚', value: ent.has_admin_penalty ? '⚠ 有记录' : '无记录', ok: !ent.has_admin_penalty },
                { label: '数据来源', value: ent.data_source ?? '-', muted: true },
              ].map((d, i) => (
                <View key={d.label} style={[styles.detailRow, i > 0 && styles.detailBorder]}>
                  <Text style={styles.detailLabel}>{d.label}</Text>
                  <Text style={[styles.detailValue, d.ok && { color: '#008a05' }, d.muted && { color: Colors.muted }]}>
                    {d.value}
                  </Text>
                </View>
              ))}
            </View>

            <Pressable style={styles.backToListBtn} onPress={() => setSelected(null)}>
              <Text style={styles.backToListText}>← 返回列表</Text>
            </Pressable>
          </View>
        ) : results.length === 0 ? (
          <Text style={styles.empty}>未找到匹配企业</Text>
        ) : results.map((r) => (
          <Pressable key={r.id} style={styles.resultCard} onPress={() => selectEnterprise(r.id)}>
            <View style={styles.rcHeader}>
              <View style={styles.rcLogo}><Text style={styles.rcLogoText}>{r.name[0]}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.rcName}>{r.name}</Text>
                <Text style={styles.rcMeta}>{r.location}</Text>
              </View>
              <Text style={[styles.rcScore, { color: (r.health_score ?? 0) >= 70 ? '#008a05' : '#e07912' }]}>
                {r.health_score ?? '-'}分
              </Text>
            </View>
          </Pressable>
        ))}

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
  navBar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  searchRow: { flexDirection: 'row', gap: Spacing.sm, paddingHorizontal: Spacing.base },
  searchInput: { flex: 1, backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.full, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md, ...Typography.bodySm, color: Colors.ink },
  empty: { ...Typography.bodySm, color: Colors.muted, textAlign: 'center', marginTop: 32 },
  resultCard: { marginHorizontal: Spacing.base, marginBottom: Spacing.sm, backgroundColor: Colors.canvas, borderRadius: Rounded.md, borderWidth: 1, borderColor: Colors.hairlineSoft, padding: Spacing.base },
  rcHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  rcLogo: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  rcLogoText: { ...Typography.bodySm, color: Colors.onPrimary, fontWeight: '600' },
  rcName: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  rcMeta: { ...Typography.badge, color: Colors.muted },
  rcScore: { ...Typography.titleMd, fontSize: 14 },
  enterpriseCard: { marginHorizontal: Spacing.base, marginTop: Spacing.lg, backgroundColor: Colors.canvas, borderRadius: Rounded.md, borderWidth: 1, borderColor: Colors.hairlineSoft, padding: Spacing.lg },
  ecHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  ecLogo: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  ecLogoText: { ...Typography.titleMd, color: Colors.onPrimary },
  ecName: { ...Typography.titleMd, color: Colors.ink, fontSize: 15 },
  ecMeta: { ...Typography.badge, color: Colors.muted },
  scoresRow: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: Spacing.lg, marginTop: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.hairlineSoft, borderBottomWidth: 1, borderBottomColor: Colors.hairlineSoft },
  scoreItem: { alignItems: 'center', gap: 2 },
  scoreNum: { ...Typography.titleMd, fontSize: 18, fontWeight: '700' },
  scoreLabel: { ...Typography.badge, color: Colors.muted },
  detailSection: { marginTop: Spacing.md },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Spacing.sm },
  detailBorder: { borderTopWidth: 1, borderTopColor: Colors.hairlineSoft },
  detailLabel: { ...Typography.bodySm, color: Colors.muted },
  detailValue: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  backToListBtn: { marginTop: Spacing.md, alignSelf: 'center' },
  backToListText: { ...Typography.bodySm, color: Colors.primary },
  warningCard: { marginHorizontal: Spacing.base, marginTop: Spacing.lg, backgroundColor: '#fff0f3', borderRadius: Rounded.md, padding: Spacing.base },
  wcHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  wcIcon: { fontSize: 16 },
  wcTitle: { ...Typography.titleSm, color: Colors.ink, fontSize: 14 },
  wcText: { ...Typography.bodySm, color: Colors.body, lineHeight: 20 },
  bold: { fontWeight: '600', color: Colors.ink },
  wcTip: { ...Typography.bodySm, color: '#c13515', fontWeight: '500', marginTop: Spacing.sm },
  spacer: { height: 40 },
});
