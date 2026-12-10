import { View } from "react-native";
import { couponStyles } from "../../styles";

/**
 * Smooth gradient overlay fading the hero photo seamlessly into the warm dark base (#2e231c)
 * with no visible horizontal band edges.
 */
export function HeroGradientOverlay() {
  const steps = 40;
  const startPct = 30;
  const endPct = 62;
  const stepSize = (endPct - startPct) / steps;

  return (
    <View style={couponStyles.heroOverlay} pointerEvents="none">
      {Array.from({ length: steps }, (_, i) => {
        const t = (i + 1) / steps;
        const alpha = t * t * (3 - 2 * t);
        return (
          <View
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: `${startPct + i * stepSize}%`,
              height: `${stepSize + 0.4}%`,
              backgroundColor: `rgba(46, 35, 28, ${alpha.toFixed(3)})`,
            }}
          />
        );
      })}
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: `${endPct}%`,
          bottom: 0,
          backgroundColor: "#2e231c",
        }}
      />
    </View>
  );
}
