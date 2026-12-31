/**
 * RescuePlay Centralized Design System
 *
 * A friendly, colourful student-style disaster-preparedness palette
 * anchored in navy and blue with energetic orange and green accents.
 */

export const colors = {
  // Core surfaces
  background: '#F0F5FC',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  surfaceAlt: '#E4EEF9',

  // Brand palette (navy & blue)
  navy: '#0F2942',
  navyLight: '#1B3E61',
  primary: '#1E6FD9',
  primaryLight: '#4A92F0',
  primaryDark: '#144E9C',
  primarySoft: '#DCEBFE',
  secondary: '#0E4C7A',
  secondarySoft: '#D6E8F5',

  // Typography
  text: '#0F2942',
  mutedText: '#4F657E',
  textInverse: '#FFFFFF',

  // Semantic accents (green, orange, red)
  success: '#1E9E5A',
  successLight: '#36B873',
  successSoft: '#DCF5E7',

  warning: '#F58216',
  warningLight: '#FF9E42',
  warningSoft: '#FFEDD8',

  danger: '#DC3545',
  dangerLight: '#F05B6A',
  dangerSoft: '#FDE4E7',

  info: '#0B87C4',
  infoSoft: '#DAF0FB',

  // Borders & dividers
  border: '#C9D8EA',
  borderLight: '#E1EAF4',
  borderStrong: '#8FA8C6',
  divider: '#DCE6F2',

  // Utility
  overlay: 'rgba(15, 41, 66, 0.55)',
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
};

export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  section: 40,
};

export const radii = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
  full: 9999,
};

export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 26,
  hero: 32,
};

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
};

export const lineHeights = {
  tight: 1.2,
  normal: 1.45,
  relaxed: 1.65,
};

export const typography = {
  h1: {
    fontSize: fontSizes.hero,
    fontWeight: fontWeights.extrabold,
    lineHeight: Math.round(fontSizes.hero * lineHeights.tight),
    color: colors.text,
  },
  h2: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.bold,
    lineHeight: Math.round(fontSizes.xxl * lineHeights.tight),
    color: colors.text,
  },
  h3: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold,
    lineHeight: Math.round(fontSizes.xl * lineHeights.normal),
    color: colors.text,
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.semibold,
    lineHeight: Math.round(fontSizes.lg * lineHeights.normal),
    color: colors.text,
  },
  body: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.regular,
    lineHeight: Math.round(fontSizes.md * lineHeights.normal),
    color: colors.text,
  },
  bodyMuted: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.regular,
    lineHeight: Math.round(fontSizes.sm * lineHeights.normal),
    color: colors.mutedText,
  },
  label: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    lineHeight: Math.round(fontSizes.sm * lineHeights.tight),
    color: colors.text,
  },
  caption: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    lineHeight: Math.round(fontSizes.xs * lineHeights.normal),
    color: colors.mutedText,
  },
  button: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    lineHeight: Math.round(fontSizes.md * lineHeights.tight),
    color: colors.textInverse,
  },
};

export const shadows = {
  sm: {
    shadowColor: colors.navy,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: colors.navy,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: colors.navy,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 8,
  },
};

export const layout = {
  screenPadding: spacing.lg,
  screenPaddingHorizontal: spacing.lg,
  screenPaddingVertical: spacing.xl,
  cardPadding: spacing.lg,
  sectionGap: spacing.xxl,
  itemGap: spacing.md,
  headerHeight: 56,
  tabBarHeight: 64,
  buttonHeight: 48,
  buttonHeightSm: 38,
  inputHeight: 48,
  borderWidth: 1,
  borderWidthThick: 2,
  maxContentWidth: 960,
  iconSize: {
    sm: 16,
    md: 22,
    lg: 28,
    xl: 36,
  },
};

export const theme = {
  colors,
  spacing,
  radii,
  fontSizes,
  fontWeights,
  lineHeights,
  typography,
  shadows,
  layout,
};

export default theme;
