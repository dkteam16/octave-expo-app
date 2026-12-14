import { useCallback, useRef } from "react";
import { Animated } from "react-native";

/**
 * Manages the animated top-progress bar used during WebView page loads.
 *
 * Uses refs (not React state) so page-load progress causes zero re-renders.
 * Driven with the native driver for smooth 60fps animation.
 *
 * Returns the three WebView event handler callbacks plus the animated values
 * needed by the presentational `ProgressBarTrack` component.
 */
export function useWebViewProgress() {
  const progress = useRef(new Animated.Value(0)).current;
  const barOpacity = useRef(new Animated.Value(0)).current;

  const onLoadStart = useCallback(() => {
    progress.setValue(0);
    barOpacity.setValue(1);
  }, [progress, barOpacity]);

  const onLoadProgress = useCallback(
    ({ nativeEvent }: { nativeEvent: { progress: number } }) => {
      Animated.timing(progress, {
        toValue: nativeEvent.progress,
        duration: 120,
        useNativeDriver: true,
      }).start();
    },
    [progress]
  );

  const onLoadEnd = useCallback(() => {
    Animated.sequence([
      Animated.timing(progress, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(barOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [progress, barOpacity]);

  return { onLoadStart, onLoadProgress, onLoadEnd, progress, barOpacity };
}
