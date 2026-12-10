import { Animated, StyleSheet, View } from "react-native";

type AnimatedValue = InstanceType<typeof Animated.Value>;

const trackStyles = StyleSheet.create({
  track: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    overflow: "hidden",
    zIndex: 10,
  },
  bar: { height: 2, backgroundColor: "#111111" },
});

/**
 * Presentational component rendering the animated progress track.
 * Used alongside `useWebViewProgress`.
 */
export function ProgressBarTrack({
  progress,
  barOpacity,
}: {
  progress: AnimatedValue;
  barOpacity: AnimatedValue;
}) {
  return (
    <View pointerEvents="none" style={trackStyles.track}>
      <Animated.View
        style={[
          trackStyles.bar,
          {
            opacity: barOpacity,
            transform: [
              {
                translateX: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-100, 0],
                }),
              },
            ],
          },
        ]}
      />
    </View>
  );
}
