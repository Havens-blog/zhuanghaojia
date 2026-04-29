import { StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Rounded } from '../src/theme/tokens';

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  navBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  backBtn: { fontSize: 28, color: Colors.ink },
  navTitle: { ...Typography.titleMd, color: Colors.ink },
  shareBtn: { fontSize: 22, color: Colors.muted },
  meta: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingHorizontal: Spacing.base, paddingBottom: Spacing.md,
  },
  metaRoom: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  metaCount: { ...Typography.bodySm, color: Colors.muted },
  grid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: Spacing.base, gap: Spacing.base,
  },
  planCard: {
    width: '47%', borderRadius: Rounded.md, overflow: 'hidden',
    borderWidth: 1.5, borderColor: 'transparent',
    backgroundColor: Colors.canvas,
  },
  planSelected: { borderColor: Colors.primary },
  planImg: { height: 130, justifyContent: 'space-between', padding: Spacing.sm },
  planBadge: {
    ...Typography.titleMd, color: Colors.muted, fontSize: 14,
    backgroundColor: Colors.canvas + '99', borderRadius: Rounded.full,
    width: 28, height: 28, textAlign: 'center', lineHeight: 28,
    alignSelf: 'flex-start',
  },
  planBadgeActive: { color: Colors.primary, backgroundColor: Colors.canvas },
  planOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 40, backgroundColor: Colors.primary + '22' },
  planLabel: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500', paddingHorizontal: Spacing.sm, paddingTop: Spacing.sm },
  planTags: { flexDirection: 'row', gap: 4, paddingHorizontal: Spacing.sm, paddingBottom: Spacing.sm, flexWrap: 'wrap' },
  planTag: { ...Typography.badge, color: Colors.muted, fontSize: 10 },
  compareEntry: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.md,
  },
  compareText: { ...Typography.bodySm, color: Colors.ink, flex: 1 },
  compareArrow: { fontSize: 20, color: Colors.muted },
  actionList: {
    marginHorizontal: Spacing.base, marginTop: Spacing.lg,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    overflow: 'hidden',
  },
  actionItem: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    padding: Spacing.base,
    borderBottomWidth: 1, borderBottomColor: Colors.hairlineSoft,
  },
  actionTitle: { ...Typography.bodySm, color: Colors.ink, fontWeight: '500' },
  actionSub: { ...Typography.badge, color: Colors.muted },
  actionArrow: { fontSize: 20, color: Colors.muted },
  footerBtns: {
    flexDirection: 'row', gap: Spacing.sm,
    marginHorizontal: Spacing.base, marginTop: Spacing.xl,
  },
  secondaryBtn: {
    flex: 1, backgroundColor: Colors.canvas, borderRadius: Rounded.sm,
    borderWidth: 1, borderColor: Colors.ink,
    paddingVertical: Spacing.sm, alignItems: 'center',
  },
  secondaryBtnText: { ...Typography.badge, color: Colors.ink },
  primaryBtn: {
    flex: 1, backgroundColor: Colors.primary, borderRadius: Rounded.sm,
    paddingVertical: Spacing.sm, alignItems: 'center',
  },
  primaryBtnText: { ...Typography.badge, color: Colors.onPrimary },
  loadingWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: Spacing.md },
  loadingText: { ...Typography.bodySm, color: Colors.muted },
  emptyCard: {
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.surfaceSoft, borderRadius: Rounded.md,
    padding: Spacing.xl, alignItems: 'center',
  },
  emptyText: { ...Typography.bodySm, color: Colors.muted },
  spacer: { height: 40 },
});
