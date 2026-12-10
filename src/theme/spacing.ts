/**
 * Octave Design System — Spacing.
 *
 * Centralized spacing values for padding, margins, gaps, and border
 * radii. Using a scale keeps layout consistent and makes global
 * adjustments a single-file change.
 */

export const spacing = {
  // ----------------------------------------------------
  // Padding / margin scale
  // ----------------------------------------------------
  0: 0,
  1: 4,
  2: 6,
  3: 8,
  4: 10,
  5: 12,
  6: 14,
  7: 16,
  8: 18,
  9: 20,
  10: 22,
  11: 24,
  12: 28,
  13: 32,
  14: 36,
  15: 40,
};

export type SpacingScale = keyof typeof spacing;

// ----------------------------------------------------
// Commonly used spacing aliases (for readability)
// ----------------------------------------------------
export const space = {
  xs: spacing[1],   // 4
  sm: spacing[2],   // 6
  md: spacing[4],   // 10
  lg: spacing[5],   // 12
  xl: spacing[7],   // 16
  xxl: spacing[11], // 24
  xxxl: spacing[13], // 32
};

// ----------------------------------------------------
// Border radius
// ----------------------------------------------------
export const borderRadius = {
  sm: 2,
  md: 3,
  lg: 4,
  base: 6,
  mdLg: 8,
  xl: 10,
  xxl: 12,
  pill: 40,
  full: 9999,
};

// ----------------------------------------------------
// Shadows
// ----------------------------------------------------
export const shadows = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 5,
    elevation: 3,
  },
  large: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 6,
    elevation: 4,
  },
  webCard: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
};
