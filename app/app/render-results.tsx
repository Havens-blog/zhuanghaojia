import { useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors } from '../src/theme/tokens';
import { fetchRenderTask } from '../src/lib/api-renders';
import type { RenderTask } from '../src/lib/api-types';
import { FALLBACK_GRADIENTS, parseImageUrls, buildPlans } from './render-results.helpers';
import { styles } from './render-results.styles';

export default function RenderResultsScreen() {
  const router = useRouter();
  const { task_id } = useLocalSearchParams<{ task_id?: string }>();
  const [task, setTask] = useState<RenderTask | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!task_id) { setLoading(false); return; }
    fetchRenderTask(Number(task_id)).then((data) => {
      setTask(data);
    }).finally(() => setLoading(false));
  }, [task_id]);

  const imageUrls = parseImageUrls(task?.result_image_urls ?? null);
  const plans = buildPlans(imageUrls);
  const roomLabel = `${task?.room_type ?? '客厅'} · ${task?.style ?? '现代简约'}`;
  const planCount = `${plans.length}套方案`;

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>正在加载效果图…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>效果图方案</Text>
          <Pressable hitSlop={12} onPress={() => Alert.alert('分享', '效果图分享功能开发中')}>
            <Text style={styles.shareBtn}>↗</Text>
          </Pressable>
        </View>

        <View style={styles.meta}>
          <Text style={styles.metaRoom}>{roomLabel}</Text>
          <Text style={styles.metaCount}>{planCount}</Text>
        </View>

        {plans.length > 0 ? (
          <View style={styles.grid}>
            {plans.map((plan, i) => (
              <Pressable
                key={plan.id}
                style={[styles.planCard, selected === i && styles.planSelected]}
                onPress={() => setSelected(i)}
              >
                <View style={[styles.planImg, { backgroundColor: FALLBACK_GRADIENTS[i % FALLBACK_GRADIENTS.length] }]}>
                  <Text style={[styles.planBadge, selected === i && styles.planBadgeActive]}>
                    {plan.id}
                  </Text>
                  {selected === i && <View style={styles.planOverlay} />}
                </View>
                <Text style={[styles.planLabel, selected === i && { color: Colors.primary }]}>
                  {plan.label}
                </Text>
                {plan.tags.length > 0 && (
                  <View style={styles.planTags}>
                    {plan.tags.map((tag) => (
                      <Text key={tag} style={styles.planTag}>{tag}</Text>
                    ))}
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>暂无效果图数据</Text>
          </View>
        )}

        <Pressable style={styles.compareEntry} onPress={() => router.push('/render-detail')}>
          <Text style={{ fontSize: 16 }}>🔲</Text>
          <Text style={styles.compareText}>改造前 vs 改造后 对比</Text>
          <Text style={styles.compareArrow}>›</Text>
        </Pressable>

        <View style={styles.actionList}>
          <Pressable style={styles.actionItem} onPress={() => router.push('/render-detail')}>
            <Text style={{ fontSize: 18 }}>💰</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>这个风格要花多少钱？</Text>
              <Text style={styles.actionSub}>AI预算估算</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </Pressable>
          <Pressable style={styles.actionItem} onPress={() => router.push('/render-detail')}>
            <Text style={{ fontSize: 18 }}>📋</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>生成材料清单</Text>
              <Text style={styles.actionSub}>地板、墙面、灯具、家具</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </Pressable>
          <Pressable style={styles.actionItem} onPress={() => router.push('/render-detail')}>
            <Text style={{ fontSize: 18 }}>🏠</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>看同风格真实案例</Text>
              <Text style={styles.actionSub}>3套同户型真实花费</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </Pressable>
        </View>

        <View style={styles.footerBtns}>
          <Pressable style={styles.secondaryBtn} onPress={() => router.push('/render-generating')}>
            <Text style={styles.secondaryBtnText}>重新生成</Text>
          </Pressable>
          <Pressable style={styles.secondaryBtn} onPress={() => router.push('/render-style')}>
            <Text style={styles.secondaryBtnText}>换风格</Text>
          </Pressable>
          <Pressable style={styles.primaryBtn} onPress={() => Alert.alert('Pro功能', '高清下载为Pro会员功能')}>
            <Text style={styles.primaryBtnText}>下载高清图</Text>
          </Pressable>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}
