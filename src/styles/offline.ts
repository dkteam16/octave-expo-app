import { StyleSheet } from "react-native";
import { colors, typography, spacing } from "../theme";

/**
 * OfflineScreen styles.
 */
export const offlineStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing[13], // 32
  },
  brand: {
    position: "absolute",
    top: 24,
    fontSize: typography.base,
    fontWeight: typography.weightBold,
    letterSpacing: typography.letterSpacingWide,
    color: colors.textPrimary,
  },
  title: {
    fontSize: typography.xl,
    fontWeight: typography.weightBold,
    letterSpacing: typography.letterSpacingNormal,
    marginBottom: 10,
    color: colors.textPrimary,
  },
  text: {
    fontSize: typography.base,
    color: colors.textLight,
    textAlign: "center",
    lineHeight: typography.lineHeightBase,
    marginBottom: 28,
  },
  retryButton: {
    backgroundColor: colors.textPrimary,
    paddingVertical: 14,
    paddingHorizontal: 36,
  },
  retryButtonText: {
    color: colors.textInverse,
    fontSize: typography.sm,
    fontWeight: typography.weightBold,
    letterSpacing: typography.letterSpacingWide,
  },
});
