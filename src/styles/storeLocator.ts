import { StyleSheet } from "react-native";
import { colors, typography, borderRadius } from "../theme";

/**
 * StoreLocatorScreen styles.
 */
export const storeLocatorStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 10,
    marginBottom: 18,
  },
  backButton: {
    padding: 8,
    zIndex: 1,
  },
  backButtonText: {
    fontSize: 22,
    fontWeight: typography.weightMedium,
    color: colors.textPrimary,
  },
  logoWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 56,
    bottom: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    fontSize: typography.xxl,
    fontWeight: typography.weightSemibold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacingNormal,
  },
  doneButton: {
    padding: 8,
    alignItems: "flex-end",
    zIndex: 1,
  },
  doneText: {
    fontSize: typography.lg,
    fontWeight: typography.weightSemibold,
    color: colors.textPrimary,
    textDecorationLine: "underline",
    textDecorationStyle: "dotted",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceLightGray,
    borderRadius: borderRadius.xl,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginHorizontal: 16,
    marginBottom: 22,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchPlaceholder: {
    fontSize: typography.lg,
    color: "#888888",
    flex: 1,
  },
  searchInput: {
    fontSize: typography.lg,
    color: colors.textPrimary,
    flex: 1,
    paddingVertical: 2,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  itemTextCol: {
    flex: 1,
  },
  itemName: {
    fontSize: typography.xl,
    fontWeight: typography.weightBold,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  itemAddress: {
    fontSize: typography.md,
    color: "#333333",
    lineHeight: typography.lineHeightMd,
  },
  itemMarker: {
    width: 16,
    height: 16,
    backgroundColor: colors.divider,
    borderRadius: borderRadius.md,
    marginLeft: 10,
  },
  itemMeta: {
    fontSize: typography.xs,
    color: "#888888",
    marginTop: 1,
  },
  countContainer: {
    paddingHorizontal: 16,
    marginTop: 4,
    marginBottom: 10,
  },
  countText: {
    fontSize: typography.md,
    color: colors.textMuted,
    fontWeight: typography.weightSemibold,
  },
  empty: {
    alignItems: "center",
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: typography.lg,
    color: colors.textMuted,
    textAlign: "center",
  },
  paginationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  paginationButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: borderRadius.base,
    backgroundColor: colors.surfaceLightGray,
  },
  paginationButtonDisabled: {
    backgroundColor: colors.divider,
  },
  paginationText: {
    fontSize: typography.xl,
    fontWeight: typography.weightSemibold,
    color: colors.textPrimary,
  },
  paginationTextDisabled: {
    color: "#999999",
  },
  paginationPageText: {
    fontSize: typography.md,
    color: colors.textMuted,
    fontWeight: typography.weightSemibold,
  },
});
