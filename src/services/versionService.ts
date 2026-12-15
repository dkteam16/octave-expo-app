import { Platform } from "react-native";
import * as Application from "expo-application";
import { api } from "./api";

const FALLBACK_APP_VERSION = "1.0.7";

export interface PlatformVersionConfig {
  latestVersion: string;
  minSupportedVersion: string;
  storeUrl: string;
  title?: string;
  message?: string;
}

interface AppVersionApiResponse {
  success: boolean;
  data?: {
    android?: PlatformVersionConfig;
    ios?: PlatformVersionConfig;
  };
}

export interface AppUpdateInfo {
  currentVersion: string;
  latestVersion: string;
  storeUrl: string;
  title: string;
  message: string;
  isForceUpdate: boolean;
}

/**
 * Compare two dot-separated version strings (e.g. "1.0.7" vs "1.0.8").
 * Returns -1 if a < b, 1 if a > b, 0 if equal.
 */
export function compareVersions(a: string, b: string): number {
  const partsA = a.split(".").map((n) => Number.parseInt(n, 10) || 0);
  const partsB = b.split(".").map((n) => Number.parseInt(n, 10) || 0);
  const length = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < length; i++) {
    const numA = partsA[i] ?? 0;
    const numB = partsB[i] ?? 0;
    if (numA < numB) return -1;
    if (numA > numB) return 1;
  }
  return 0;
}

/**
 * Resolve the installed app version string.
 */
export function getCurrentAppVersion(): string {
  return Application.nativeApplicationVersion || FALLBACK_APP_VERSION;
}

/**
 * Check the backend for an available app update.
 * Returns update metadata if an update is needed, or null otherwise (fail-safe).
 */
export async function checkAppUpdate(): Promise<AppUpdateInfo | null> {
  if (Platform.OS !== "android" && Platform.OS !== "ios") {
    return null;
  }

  try {
    const response = await api.get<AppVersionApiResponse>("/app-version");
    const platformConfig =
      Platform.OS === "ios" ? response?.data?.ios : response?.data?.android;

    if (!platformConfig?.latestVersion || !platformConfig?.storeUrl) {
      return null;
    }

    const currentVersion = getCurrentAppVersion();
    const minSupported =
      platformConfig.minSupportedVersion || platformConfig.latestVersion;

    const isForceUpdate = compareVersions(currentVersion, minSupported) < 0;
    const isUpdateAvailable =
      isForceUpdate ||
      compareVersions(currentVersion, platformConfig.latestVersion) < 0;

    if (!isUpdateAvailable) {
      return null;
    }

    return {
      currentVersion,
      latestVersion: platformConfig.latestVersion,
      storeUrl: platformConfig.storeUrl,
      title: platformConfig.title || "Update Available",
      message:
        platformConfig.message ||
        "A new version of Octave Mettle is available with improvements and bug fixes.",
      isForceUpdate,
    };
  } catch {
    return null;
  }
}

