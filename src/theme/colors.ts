/**
 * Octave Design System — Color palette.
 *
 * All colors used across the app are defined here so a single change
 * propagates everywhere. Colors are grouped by their role rather than
 * by the component that uses them, which keeps the palette reusable.
 */

export const colors = {
  // ----------------------------------------------------
  // Brand
  // ----------------------------------------------------
  brand: "#111111",        // near-black primary brand color
  brandDark: "#2e231c",    // warm dark brown (coupon select background)
  brandLight: "#fbf8f5",   // warm off-white (coupon detail background)

  // ----------------------------------------------------
  // Surface / background
  // ----------------------------------------------------
  background: "#ffffff",   // default screen background
  surfaceWhite: "#ffffff",
  surfaceWarm: "#fbf8f5",  // coupon detail / offline container
  surfaceLightGray: "#f3f3f3",
  surfaceDivider: "#e8e2dc",
  surfaceTicket: "#f3e2d0", // coupon ticket card background

  // ----------------------------------------------------
  // Text
  // ----------------------------------------------------
  textPrimary: "#111111",
  textSecondary: "#444444",
  textMuted: "#666666",
  textLight: "#6b6b6b",
  textPlaceholder: "#888888",
  textInverse: "#ffffff",

  // ----------------------------------------------------
  // Accent
  // ----------------------------------------------------
  accent: "#1a1a1a",        // CTA button background
  accentBadge: "#fae8d8",   // highlight badge background
  accentBadgeText: "#b35c24",
  accentBlue: "#38bdf8",    // web preview brand blue
  accentRed: "#d32f2f",     // "On Selected Stores Only" link red
  accentGreen: "#2e7d32",   // copied toast green

  // ----------------------------------------------------
  // Border / divider
  // ----------------------------------------------------
  border: "#e6ddd5",        // barcode card border
  borderLight: "#e2e8f0",   // web preview card border
  divider: "#e8e2dc",

  // ----------------------------------------------------
  // Overlay / translucent
  // ----------------------------------------------------
  overlayCoupon: "rgba(46, 35, 28, 1)",   // hero gradient end
  overlayInfoCard: "rgba(56, 189, 248, 0.08)",
  overlayInfoCardBorder: "rgba(56, 189, 248, 0.2)",

  // ----------------------------------------------------
  // Web preview (dark theme)
  // ----------------------------------------------------
  webBg: "#0f172a",        // web preview container background
  webCard: "#1e293b",      // web preview card background
  webCardBorder: "#334155",
  webTextMuted: "#94a3b8",
  webTextLight: "#cbd5e1",
  webTextWhite: "#f8fafc",
  webInfoBg: "rgba(56, 189, 248, 0.08)",
};
