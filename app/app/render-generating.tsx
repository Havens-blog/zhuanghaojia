import { useEffect, useState } from 'react';
import {
  View, Text, Pressable, ActivityIndicator, ScrollView, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { createRenderTask } from '../src/lib/api-renders';
import { useRenderFlowStore } from '../src/stores';

export default function RenderGeneratingScreen() {
  const router = useRouter();
  const { roomType, style, photoUris } = useRenderFlowStore();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    createRenderTask({
      room_type: roomType || '客厅',
      style: style || '现代简约',
      photo_uris: photoUris.length > 0 ? photoUris : undefined,
    }).then((task) => {
      if (task) {
        router.replace(`/render-results?task_id=${task.id}`);
      } else {
        setError('生成失败，请重试');
      }
    }).catch(() => setError('网络错误，请重试'));
  }, [router, roomType, style, photoUris]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>AI效果图</Text>
        </View>

        {/* Steps bar */}
        <View style={styles.stepsBar}>
          <View style={styles.stepItem}>
            <View style={styles.stepNumDone}><Text style={styles.stepNumDoneText}>✓</Text></View>
            <Text style={styles.stepTextDone}>上传照片</Text>
          </View>
          <View style={styles.stepLineDone} />
          <View style={styles.stepItem}>
            <View style={styles.stepNumDone}><Text style={styles.stepNumDoneText}>✓</Text></View>
            <Text style={styles.stepTextDone}>选风格</Text>
          </View>
          <View style={styles.stepLineDone} />
          <View style={styles.stepItem}>
            <View style={styles.stepNumActive}><Text style={styles.stepNumText}>3</Text></View>
            <Text style={styles.stepTextActive}>生成</Text>
          </View>
        </View>

        {/* Generating indicator */}
        <View style={styles.generatingWrap}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.statusText}>
            {error ?? `正在生成 ${style || '现代简约'} 风格效果图…`}
          </Text>
          {error && (
            <Pressable style={styles.retryBtn} onPress={() => setError(null)}>
              <Text style={styles.retryBtnText}>重试</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.tip}>
          <Text style={styles.tipText}>💡 生成期间你可以浏览同风格案例获取灵感</Text>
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
  stepTextDone: { ...Typography.badge, color: Colors.primary },
  stepTextActive: { ...Typography.badge, color: Colors.primary, fontWeight: '600' },
  stepLineDone: { flex: 1, height: 2, backgroundColor: Colors.primary, marginHorizontal: Spacing.xs },
  generatingWrap: {
    alignItems: 'center', marginTop: Spacing.xxl,
    gap: Spacing.md, paddingHorizontal: Spacing.base,
  },
  statusText: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  retryBtn: {
    backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.sm,
    marginTop: Spacing.sm,
  },
  retryBtnText: { ...Typography.buttonSm, color: Colors.onPrimary },
  tip: { paddingHorizontal: Spacing.base, marginTop: Spacing.lg },
  tipText: { ...Typography.bodySm, color: Colors.muted },
  spacer: { height: 40 },
});
