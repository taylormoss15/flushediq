/** Spacing, radii, typography tokens. 4pt base grid. */

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 44,
  huge: 64,
} as const;

/** Bottom padding for scroll content so it clears the floating tab bar. */
export const TAB_SCROLL_PAD = 128;

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 26,
  pill: 999,
} as const;

/** Font family names as registered by useFonts() in the root layout. */
export const font = {
  display: 'Sora_700Bold',
  displaySemi: 'Sora_600SemiBold',
  displayMed: 'Sora_500Medium',
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

/** Type ramp. Numbers are the app's hero — display face, tight leading. */
export const type = {
  hero: { fontFamily: font.display, fontSize: 64, lineHeight: 64 },
  h1: { fontFamily: font.display, fontSize: 30, lineHeight: 36 },
  h2: { fontFamily: font.displaySemi, fontSize: 22, lineHeight: 28 },
  h3: { fontFamily: font.displaySemi, fontSize: 18, lineHeight: 24 },
  title: { fontFamily: font.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: font.regular, fontSize: 15, lineHeight: 22 },
  bodyMed: { fontFamily: font.medium, fontSize: 15, lineHeight: 22 },
  small: { fontFamily: font.regular, fontSize: 13, lineHeight: 19 },
  smallMed: { fontFamily: font.medium, fontSize: 13, lineHeight: 18 },
  label: {
    fontFamily: font.semibold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.8,
  },
  caption: { fontFamily: font.medium, fontSize: 11, lineHeight: 14 },
} as const;

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  glow: {
    shadowColor: '#3BE081',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 22,
    elevation: 10,
  },
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
} as const;
