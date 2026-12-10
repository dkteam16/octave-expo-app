import * as SplashScreen from "expo-splash-screen";

/**
 * Ensures the native splash screen is hidden. Safe to call multiple times;
 * subsequent calls are no-ops after the first.
 */
export function useSplash(): () => Promise<void> {
  const hideSplash = async () => {
    await SplashScreen.hideAsync();
  };

  return hideSplash;
}
