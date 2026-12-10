/**
 * Octave Design System — Typography.
 *
 * Centralized font sizes, weights, and letter-spacing values so text
 * styles are consistent across screens.
 */

export const typography = {
  // ----------------------------------------------------
  // Font families
  // ----------------------------------------------------
  monospace: {
    ios: "Courier",
    default: "monospace",
  },

  // ----------------------------------------------------
  // Font sizes
  // ----------------------------------------------------
  xs: 8,
  sm: 9,
  base: 12,
  md: 13,
  lg: 14,
  xl: 15,
  xxl: 16,
  titleSm: 18,
  title: 20,
  titleLg: 23,
  titleXl: 24,
  headingSm: 26,
  heading: 28,

  // ----------------------------------------------------
  // Font weights
  // ----------------------------------------------------
  weightRegular: "400" as const,
  weightMedium: "500" as const,
  weightSemibold: "600" as const,
  weightBold: "700" as const,
  weightExtraBold: "800" as const,
  weightBlack: "900" as const,
  weightThin: "300" as const,

  // ----------------------------------------------------
  // Letter spacing
  // ----------------------------------------------------
  letterSpacingTight: 1,
  letterSpacingNormal: 2,
  letterSpacingWide: 4,
  letterSpacingWider: 6,

  // ----------------------------------------------------
  // Line heights
  // ----------------------------------------------------
  lineHeightTight: 11,
  lineHeightSm: 12,
  lineHeightBase: 18,
  lineHeightMd: 19,
  lineHeightLg: 20,
  lineHeightXl: 22,
};
