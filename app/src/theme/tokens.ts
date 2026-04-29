/**
 * Design tokens derived from DESIGN.md (Airbnb Design System)
 * All colors, typography, spacing, rounded, and shadow values
 * must match the root DESIGN.md definition exactly.
 */

export const Colors = {
  // Brand & Accent
  primary: '#ff385c',
  primaryActive: '#e00b41',
  primaryDisabled: '#ffd1da',

  // Text
  ink: '#222222',
  body: '#3f3f3f',
  muted: '#6a6a6a',
  mutedSoft: '#929292',

  // Borders
  hairline: '#dddddd',
  hairlineSoft: '#ebebeb',
  borderStrong: '#c1c1c1',

  // Surfaces
  canvas: '#ffffff',
  surfaceSoft: '#f7f7f7',
  surfaceStrong: '#f2f2f2',

  // On colors
  onPrimary: '#ffffff',
  onDark: '#ffffff',

  // Semantic
  error: '#c13515',
  success: '#008a05',
  warning: '#e07912',

  // Pro brand
  proColor: '#7c3aed',

  // Scrim
  scrim: 'rgba(0, 0, 0, 0.5)',
} as const;

export const Typography = {
  displayXl: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: 0,
  },
  displayLg: {
    fontSize: 22,
    fontWeight: '500' as const,
    lineHeight: 26,
    letterSpacing: -0.44,
  },
  displayMd: {
    fontSize: 21,
    fontWeight: '700' as const,
    lineHeight: 30,
    letterSpacing: 0,
  },
  displaySm: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: -0.18,
  },
  titleMd: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0,
  },
  titleSm: {
    fontSize: 16,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0,
  },
  bodyMd: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodySm: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0,
  },
  caption: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 18,
    letterSpacing: 0,
  },
  captionSm: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0,
  },
  badge: {
    fontSize: 11,
    fontWeight: '600' as const,
    lineHeight: 13,
    letterSpacing: 0,
  },
  buttonMd: {
    fontSize: 16,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0,
  },
  buttonSm: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 18,
    letterSpacing: 0,
  },
  navLink: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0,
  },
} as const;

export const Rounded = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 32,
  full: 9999,
} as const;

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  section: 64,
} as const;

/** Single shadow tier per DESIGN.md */
export const Shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  none: {},
} as const;

/** Font family — Airbnb Cereal VF not available on device, use system stack */
export const FontFamily = {
  primary: "Circular, -apple-system, system-ui, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif",
} as const;
