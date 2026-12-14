import { StyleSheet } from "react-native";
import { colors } from "../theme";

/**
 * Core app shell styles used by App.tsx (safe area, WebView, loader).
 */
export const coreStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  webview: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 10,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
});
