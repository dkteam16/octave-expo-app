import { StyleSheet } from "react-native";
import { colors, typography, borderRadius, shadows } from "../theme";

/**
 * CouponScreen styles — 3-step coupon flow (select / online / offline).
 */
export const couponStyles = StyleSheet.create({
  // ----------------------------------------------------
  // Safe area overlay (dark variant for "select" step)
  // ----------------------------------------------------
  darkSafeArea: {
    flex: 1,
    backgroundColor: colors.brandDark,
  },

  // ----------------------------------------------------
  // Select step container
  // ----------------------------------------------------
  selectContainer: {
    flex: 1,
    backgroundColor: colors.brandDark,
    position: "relative",
  },
  heroImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "62%",
    width: "100%",
    resizeMode: "cover",
  },
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  selectContent: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 24,
    justifyContent: "space-between",
  },
  brandHeader: {
    alignItems: "center",
    paddingTop: 8,
    marginBottom: 8,
  },
  welcomeBlock: {
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 14,
  },
  welcomeTitle: {
    fontSize: typography.headingSm,
    fontWeight: typography.weightBold,
    color: colors.textInverse,
    textAlign: "center",
    marginBottom: 6,
  },
  welcomeSubtitle: {
    fontSize: typography.lg,
    color: "rgba(255, 255, 255, 0.9)",
    textAlign: "center",
    paddingHorizontal: 16,
  },
  ticketWrapper: {
    alignSelf: "stretch",
    position: "relative",
    marginVertical: 16,
  },
  ticketBody: {
    backgroundColor: colors.surfaceTicket,
    borderRadius: borderRadius.lg,
    paddingVertical: 18,
    paddingHorizontal: 20,
    alignItems: "center",
    position: "relative",
    ...shadows.large,
  },
  ticketNotchLeft: {
    position: "absolute",
    left: -10,
    top: "50%",
    marginTop: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.brandDark,
  },
  ticketNotchRight: {
    position: "absolute",
    right: -10,
    top: "50%",
    marginTop: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.brandDark,
  },
  ticketAmount: {
    fontSize: 36,
    fontWeight: typography.weightExtraBold,
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  ticketDesc: {
    fontSize: typography.lg,
    fontWeight: typography.weightMedium,
    color: "#2a231e",
    marginTop: 2,
  },
  questionText: {
    fontSize: typography.lg,
    color: "rgba(255, 255, 255, 0.88)",
    textAlign: "center",
    marginTop: 2,
  },
  optionCardsContainer: {
    marginBottom: 6,
  },
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceWhite,
    borderRadius: borderRadius.xxl,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginBottom: 12,
    ...shadows.medium,
  },
  optionIconBox: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  optionTextCol: {
    flex: 1,
  },
  optionTitle: {
    fontSize: typography.xxl,
    fontWeight: typography.weightBold,
    color: colors.textPrimary,
  },
  optionSubtitle: {
    fontSize: typography.md,
    color: "#555555",
    marginTop: 2,
  },
  optionChevron: {
    fontSize: 22,
    fontWeight: typography.weightRegular,
    color: colors.textPrimary,
    marginLeft: 8,
  },

  // ----------------------------------------------------
  // Detail steps (online / offline)
  // ----------------------------------------------------
  detailContainer: {
    flex: 1,
    backgroundColor: colors.brandLight,
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
  },
  detailHeaderBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    position: "relative",
    marginBottom: 4,
  },
  detailBackButton: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 44,
    justifyContent: "center",
    alignItems: "flex-start",
    zIndex: 10,
  },
  detailBackButtonText: {
    fontSize: 28,
    fontWeight: typography.weightThin,
    color: colors.textPrimary,
    lineHeight: 30,
  },
  detailIllustrationContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    marginBottom: 14,
  },
  detailIllustrationImage: {
    width: 155,
    height: 125,
    resizeMode: "contain",
  },
  detailHeading: {
    fontSize: typography.titleLg,
    fontWeight: typography.weightBold,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: 10,
  },
  detailSubtitleRow: {
    fontSize: 14.5,
    color: "#333333",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 10,
    marginBottom: 22,
  },
  highlightBadge: {
    backgroundColor: colors.accentBadge,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: borderRadius.md,
    fontWeight: typography.weightBold,
    color: colors.accentBadgeText,
  },
  dashedCodeBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fcf0e6",
    borderWidth: 1.5,
    borderColor: "#d9c0b0",
    borderStyle: "dashed",
    borderRadius: borderRadius.xxl,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: 18,
  },
  dashedCodeText: {
    fontSize: typography.xxl,
    fontWeight: typography.weightExtraBold,
    letterSpacing: typography.letterSpacingNormal,
    color: colors.textPrimary,
    marginRight: 14,
  },
  ctaButton: {
    backgroundColor: colors.accent,
    borderRadius: borderRadius.xl,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    ...shadows.medium,
  },
  ctaButtonText: {
    color: colors.textInverse,
    fontSize: typography.lg,
    fontWeight: typography.weightSemibold,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 18,
  },
  offerDetailsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  infoIconBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.4,
    borderColor: colors.textPrimary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  infoIconText: {
    fontSize: typography.xs,
    fontWeight: typography.weightBold,
    color: colors.textPrimary,
  },
  offerDetailsTitle: {
    fontSize: 14.5,
    fontWeight: typography.weightBold,
    color: colors.textPrimary,
  },
  offerBullet: {
    fontSize: typography.md,
    color: "#444444",
    lineHeight: 22,
    marginBottom: 4,
    paddingLeft: 4,
  },
  barcodeCard: {
    backgroundColor: colors.surfaceWhite,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: "center",
    marginBottom: 14,
    ...shadows.small,
  },
  barcodeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 76,
    marginBottom: 12,
  },
  barcodeNumber: {
    fontSize: typography.xl,
    fontWeight: typography.weightBold,
    letterSpacing: 2,
    color: colors.textPrimary,
    textAlign: "center",
    flexShrink: 1,
  },
  barcodeCodeRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  storePresentText: {
    fontSize: typography.lg,
    color: "#333333",
    textAlign: "center",
    marginBottom: 4,
  },
  continueLinkButton: {
    alignItems: "center",
    paddingVertical: 14,
    marginTop: 8,
  },
  continueLinkText: {
    fontSize: typography.lg,
    fontWeight: typography.weightSemibold,
    color: colors.textPrimary,
    textDecorationLine: "underline",
  },
  copiedToast: {
    fontSize: typography.base,
    color: colors.accentGreen,
    fontWeight: typography.weightBold,
    textAlign: "center",
    marginBottom: 10,
  },

  // ----------------------------------------------------
  // Brand wordmark (OCTAVE®)
  // ----------------------------------------------------
  brandRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  brandTextWhite: {
    fontSize: typography.xxl,
    fontWeight: typography.weightMedium,
    color: "#ffffff",
    letterSpacing: typography.letterSpacingWide,
  },
  brandRegWhite: {
    fontSize: typography.xs,
    fontWeight: typography.weightMedium,
    color: "#ffffff",
    marginTop: 1,
    marginLeft: -3,
  },
  brandTextDark: {
    fontSize: typography.titleSm,
    fontWeight: typography.weightMedium,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacingWide,
  },
  brandRegDark: {
    fontSize: typography.xs,
    fontWeight: typography.weightMedium,
    color: colors.textPrimary,
    marginTop: 1,
    marginLeft: -3,
  },

  // ----------------------------------------------------
  // "On Selected Stores Only" link (coupon offline screen)
  // ----------------------------------------------------
  storeSelectedStoresRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  storeSelectedStoresText: {
    fontSize: typography.md,
    color: colors.accentRed,
    textDecorationLine: "underline",
    textDecorationStyle: "dotted",
  },
  storeSelectedStoresArrow: {
    fontSize: 20,
    color: colors.accentRed,
    marginLeft: 6,
  },
});
