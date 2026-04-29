import { StyleSheet } from 'react-native';
import { Colors, Rounded, Spacing, Typography, Shadows, FontFamily } from '../theme/tokens';

/**
 * Primary CTA button — Rausch #ff385c, 8px radius, 48px height per DESIGN.md
 */
export const buttonPrimaryStyles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    borderRadius: Rounded.sm,
    height: 48,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerActive: {
    backgroundColor: Colors.primaryActive,
  },
  containerDisabled: {
    backgroundColor: Colors.primaryDisabled,
  },
  text: {
    color: Colors.onPrimary,
    ...Typography.buttonMd,
  },
});

/**
 * Secondary button — white fill, ink text, hairline border
 */
export const buttonSecondaryStyles = StyleSheet.create({
  container: {
    backgroundColor: Colors.canvas,
    borderRadius: Rounded.sm,
    height: 48,
    paddingHorizontal: Spacing.lg - 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.ink,
  },
  text: {
    color: Colors.ink,
    ...Typography.buttonMd,
  },
});

/**
 * Card surface — 14px radius, single shadow tier per DESIGN.md
 */
export const cardStyles = StyleSheet.create({
  container: {
    backgroundColor: Colors.canvas,
    borderRadius: Rounded.md,
    ...Shadows.card,
    overflow: 'hidden',
  },
  padding: {
    padding: Spacing.lg,
  },
  paddingSmall: {
    padding: Spacing.base,
  },
});

/**
 * Text input — 8px radius, 56px height per DESIGN.md
 */
export const textInputStyles = StyleSheet.create({
  container: {
    backgroundColor: Colors.canvas,
    borderWidth: 1,
    borderColor: Colors.hairline,
    borderRadius: Rounded.sm,
    height: 56,
    paddingHorizontal: Spacing.md,
    justifyContent: 'center',
  },
  input: {
    ...Typography.bodyMd,
    color: Colors.ink,
    padding: 0,
  },
  label: {
    ...Typography.caption,
    color: Colors.muted,
    marginBottom: Spacing.xxs,
  },
});

/**
 * Tab bar — bottom navigation, 70px height per DESIGN.md
 */
export const tabBarStyles = StyleSheet.create({
  container: {
    backgroundColor: Colors.canvas,
    borderTopWidth: 1,
    borderTopColor: Colors.hairlineSoft,
    height: 70,
    paddingTop: Spacing.sm,
  },
  tabItem: {
    alignItems: 'center',
    gap: Spacing.xxs,
  },
  tabIcon: {
    fontSize: 22,
    color: Colors.muted,
  },
  tabIconActive: {
    color: Colors.primary,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.muted,
  },
  tabLabelActive: {
    color: Colors.primary,
  },
});

/**
 * Section header — 21px/700 title per DESIGN.md
 */
export const sectionHeaderStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.md,
  },
  title: {
    ...Typography.displayMd,
    color: Colors.ink,
  },
  action: {
    ...Typography.bodySm,
    color: Colors.ink,
    textDecorationLine: 'underline',
  },
});

/**
 * Badge / tag components
 */
export const badgeStyles = StyleSheet.create({
  base: {
    ...Typography.badge,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: Rounded.full,
    overflow: 'hidden',
  },
  primary: {
    backgroundColor: '#fff0f3',
    color: Colors.primary,
  },
  success: {
    backgroundColor: '#edfcf0',
    color: Colors.success,
  },
  warning: {
    backgroundColor: '#fff5eb',
    color: Colors.warning,
  },
  error: {
    backgroundColor: '#fff0f3',
    color: Colors.error,
  },
  pro: {
    backgroundColor: '#f3eeff',
    color: Colors.proColor,
  },
});

/**
 * Search bar — pill shape per DESIGN.md
 */
export const searchBarStyles = StyleSheet.create({
  container: {
    backgroundColor: Colors.canvas,
    borderRadius: Rounded.full,
    ...Shadows.card,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: Rounded.full,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    color: Colors.onPrimary,
    fontSize: 16,
  },
  title: {
    ...Typography.caption,
    color: Colors.ink,
    fontWeight: '600',
  },
  subtitle: {
    ...Typography.badge,
    color: Colors.muted,
    marginTop: 2,
  },
});
