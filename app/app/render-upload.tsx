import { useState } from 'react';
import {
  View, Text, Pressable, ScrollView, StyleSheet, Alert, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';
import { useRenderFlowStore } from '../src/stores';
import { pickImage } from '../src/lib/upload';
import type { PickResult } from '../src/lib/upload';

const ROOMS = [
  { icon: '🏢', name: '客厅' },
  { icon: '💤', name: '主卧' },
  { icon: '🍳', name: '厨房' },
  { icon: '🚿', name: '卫生间' },
  { icon: '☀️', name: '阳台' },
  { icon: '🍽️', name: '餐厅' },
  { icon: '📚', name: '书房' },
  { icon: '🧸', name: '儿童房' },
];

export default function RenderUploadScreen() {
  const router = useRouter();
  const { setRoomType, setPhotoUris } = useRenderFlowStore();
  const [selectedRoom, setSelectedRoom] = useState('客厅');
  const [photos, setPhotos] = useState<string[]>([]);

  const handlePick = async (source: 'camera' | 'library' = 'library') => {
    const result = await pickImage(source);
    if (result) {
      setPhotos((prev) => [...prev, result.uri]);
    }
  };

  const handleNext = () => {
    setRoomType(selectedRoom);
    setPhotoUris(photos);
    router.push('/render-style');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.navBar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.backBtn}>‹</Text>
          </Pressable>
          <Text style={styles.navTitle}>AI效果图</Text>
        </View>

        {/* Step indicator */}
        <View style={styles.stepsBar}>
          <View style={styles.stepItem}>
            <View style={styles.stepNumActive}><Text style={styles.stepNumText}>1</Text></View>
            <Text style={styles.stepTextActive}>上传照片</Text>
          </View>
          <View style={styles.stepLine} />
          <View style={styles.stepItem}>
            <View style={styles.stepNum}><Text style={styles.stepNumTextMuted}>2</Text></View>
            <Text style={styles.stepText}>选风格</Text>
          </View>
          <View style={styles.stepLine} />
          <View style={styles.stepItem}>
            <View style={styles.stepNum}><Text style={styles.stepNumTextMuted}>3</Text></View>
            <Text style={styles.stepText}>生成</Text>
          </View>
        </View>

        {/* Room grid */}
        <Text style={styles.sectionTitle}>选择房间</Text>
        <View style={styles.roomGrid}>
          {ROOMS.map((room) => (
            <Pressable
              key={room.name}
              style={[styles.roomItem, selectedRoom === room.name && styles.roomSelected]}
              onPress={() => setSelectedRoom(room.name)}
            >
              <Text style={styles.roomIcon}>{room.icon}</Text>
              <Text style={[styles.roomName, selectedRoom === room.name && { color: Colors.primary }]}>
                {room.name}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Upload area */}
        <Text style={styles.sectionTitle}>上传房间照片</Text>
        <View style={styles.uploadActions}>
          <Pressable style={styles.uploadBtn} onPress={() => handlePick('camera')}>
            <Text style={styles.uploadBtnIcon}>📷</Text>
            <Text style={styles.uploadBtnLabel}>拍照</Text>
          </Pressable>
          <Pressable style={styles.uploadBtn} onPress={() => handlePick('library')}>
            <Text style={styles.uploadBtnIcon}>🖼️</Text>
            <Text style={styles.uploadBtnLabel}>相册</Text>
          </Pressable>
        </View>
        {photos.length > 0 && (
          <ScrollView horizontal style={styles.photoScroll} contentContainerStyle={styles.photoRow}>
            {photos.map((uri, i) => (
              <Image key={i} source={{ uri }} style={styles.photoThumb} />
            ))}
          </ScrollView>
        )}
        <View style={styles.tipsRow}>
          <Text style={styles.tipGood}>✓ 空房间效果最佳</Text>
          <Text style={styles.tipGood}>✓ 正面拍摄，光线充足</Text>
          <Text style={styles.tipBad}>✗ 避免堆满杂物</Text>
          <Text style={styles.tipBad}>✗ 避免严重逆光</Text>
        </View>

        {/* Multi angle */}
        <Text style={styles.sectionTitle}>添加更多角度（可选）</Text>
        <View style={styles.angleRow}>
          <View style={[styles.angleSlot, styles.angleFilled]}>
            <View style={styles.angleImg} />
            <Text style={styles.angleLabel}>正面</Text>
          </View>
          <View style={styles.angleSlot}>
            <Text style={styles.angleAdd}>+</Text>
            <Text style={styles.angleLabel}>侧面</Text>
          </View>
          <View style={styles.angleSlot}>
            <Text style={styles.angleAdd}>+</Text>
            <Text style={styles.angleLabel}>全景</Text>
          </View>
        </View>

        {/* Free count */}
        <View style={styles.freeCount}>
          <Text style={styles.freeIcon}>🆓</Text>
          <Text style={styles.freeText}>本月剩余 <Text style={styles.bold}>3</Text> 次免费生成</Text>
          <Pressable onPress={() => router.push('/login')}>
            <Text style={styles.freePro}>Pro无限次 ›</Text>
          </Pressable>
        </View>

        {/* CTA */}
        <Pressable
          style={styles.primaryBtn}
          onPress={handleNext}
        >
          <Text style={styles.primaryBtnText}>下一步：选择风格 ›</Text>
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
  stepTextActive: { ...Typography.badge, color: Colors.primary, fontWeight: '600' },
  stepText: { ...Typography.badge, color: Colors.muted },
  stepLine: { flex: 1, height: 2, backgroundColor: Colors.hairlineSoft, marginHorizontal: Spacing.xs },
  sectionTitle: {
    ...Typography.titleMd, color: Colors.ink, fontSize: 15,
    paddingHorizontal: Spacing.base, paddingTop: Spacing.lg, paddingBottom: Spacing.sm,
  },
  roomGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: Spacing.base, gap: Spacing.sm,
  },
  roomItem: {
    width: '23%', alignItems: 'center', gap: Spacing.xs,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    paddingVertical: Spacing.md,
  },
  roomSelected: { backgroundColor: '#fff0f3', borderWidth: 1.5, borderColor: Colors.primary },
  roomIcon: { fontSize: 22 },
  roomName: { ...Typography.badge, color: Colors.body },
  uploadArea: { marginHorizontal: Spacing.base },
  uploadActions: { flexDirection: 'row', gap: Spacing.md, marginHorizontal: Spacing.base },
  uploadBtn: { flex: 1, backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md, paddingVertical: Spacing.lg, alignItems: 'center', gap: Spacing.xs },
  uploadBtnIcon: { fontSize: 28 },
  uploadBtnLabel: { ...Typography.bodySm, color: Colors.ink },
  photoScroll: { marginHorizontal: Spacing.base, marginTop: Spacing.sm },
  photoRow: { gap: Spacing.sm },
  photoThumb: { width: 80, height: 60, borderRadius: Rounded.sm },
  uploadPreview: {
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    height: 180, justifyContent: 'center', alignItems: 'center', gap: Spacing.sm,
  },
  uploadIcon: { fontSize: 36 },
  uploadText: { ...Typography.bodySm, color: Colors.muted },
  tipsRow: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: Spacing.base, gap: Spacing.sm, marginTop: Spacing.sm,
  },
  tipGood: { ...Typography.badge, color: '#008a05', width: '48%' },
  tipBad: { ...Typography.badge, color: Colors.muted, width: '48%' },
  angleRow: {
    flexDirection: 'row', paddingHorizontal: Spacing.base, gap: Spacing.md,
  },
  angleSlot: {
    width: 80, alignItems: 'center', gap: 4,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    paddingVertical: Spacing.md,
  },
  angleFilled: { backgroundColor: Colors.hairlineSoft },
  angleImg: { width: 60, height: 40, borderRadius: Rounded.xs, backgroundColor: '#f5f0eb' },
  angleAdd: { fontSize: 24, color: Colors.muted },
  angleLabel: { ...Typography.badge, color: Colors.muted },
  freeCount: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  freeIcon: { fontSize: 14 },
  freeText: { ...Typography.bodySm, color: Colors.body, flex: 1 },
  bold: { fontWeight: '600' },
  freePro: { ...Typography.badge, color: Colors.proColor },
  primaryBtn: {
    marginHorizontal: Spacing.base, marginTop: Spacing.base, marginBottom: Spacing.lg,
    backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingVertical: Spacing.md + 2, alignItems: 'center',
  },
  primaryBtnText: { ...Typography.buttonMd, color: Colors.onPrimary },
  spacer: { height: 20 },
});
