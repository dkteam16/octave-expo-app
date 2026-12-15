import React, { useCallback } from "react";
import {
  Linking,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { AppUpdateInfo } from "../services/versionService";
import { borderRadius, colors, shadows, typography } from "../theme";
import { OctaveLogo } from "./coupon/OctaveLogo";

interface UpdateModalProps {
  visible: boolean;
  updateInfo: AppUpdateInfo | null;
  onDismiss: () => void;
}

/**
 * App update prompt modal supporting optional ("Later" + "Update Now")
 * and mandatory (force update) modes.
 */
export function UpdateModal({
  visible,
  updateInfo,
  onDismiss,
}: UpdateModalProps) {
  const handleUpdatePress = useCallback(async () => {
    if (!updateInfo?.storeUrl) return;

    const url = updateInfo.storeUrl;
    if (Platform.OS === "android" && url.includes("id=")) {
      const packageMatch = url.match(/id=([^&]+)/);
      if (packageMatch?.[1]) {
        const marketUrl = `market://details?id=${packageMatch[1]}`;
        try {
          const canOpen = await Linking.canOpenURL(marketUrl);
          if (canOpen) {
            await Linking.openURL(marketUrl);
            return;
          }
        } catch {
          // Fall back to HTTPS Play Store URL
        }
      }
    }

    Linking.openURL(url).catch(() => {});
  }, [updateInfo]);

  if (!updateInfo) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => {
        if (!updateInfo.isForceUpdate) {
          onDismiss();
        }
      }}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.logoWrap}>
            <OctaveLogo dark />
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>v{updateInfo.latestVersion}</Text>
          </View>

          <Text style={styles.title}>{updateInfo.title}</Text>
          <Text style={styles.message}>{updateInfo.message}</Text>

          <Pressable style={styles.primaryButton} onPress={handleUpdatePress}>
            <Text style={styles.primaryButtonText}>Update Now</Text>
          </Pressable>

          {!updateInfo.isForceUpdate && (
            <Pressable style={styles.secondaryButton} onPress={onDismiss}>
              <Text style={styles.secondaryButtonText}>Later</Text>
            </Pressable>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.55)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  card: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: colors.surfaceWarm,
    borderRadius: borderRadius.xxl,
    paddingHorizontal: 24,
    paddingVertical: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.large,
  },
  logoWrap: {
    marginBottom: 14,
  },
  badge: {
    backgroundColor: colors.accentBadge,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.pill,
    marginBottom: 12,
  },
  badgeText: {
    fontSize: typography.base,
    fontWeight: typography.weightSemibold,
    color: colors.accentBadgeText,
  },
  title: {
    fontSize: typography.title,
    fontWeight: typography.weightBold,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: 8,
  },
  message: {
    fontSize: typography.lg,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: typography.lineHeightLg,
    marginBottom: 22,
  },
  primaryButton: {
    width: "100%",
    backgroundColor: colors.accent,
    paddingVertical: 14,
    borderRadius: borderRadius.lg,
    alignItems: "center",
  },
  primaryButtonText: {
    fontSize: typography.xl,
    fontWeight: typography.weightSemibold,
    color: colors.textInverse,
  },
  secondaryButton: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  secondaryButtonText: {
    fontSize: typography.lg,
    fontWeight: typography.weightMedium,
    color: colors.textMuted,
  },
});

