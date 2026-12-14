import { View } from "react-native";

/**
 * 3 accent spark tick marks for ticket decoration.
 */
export function SparkTicks() {
  return (
    <View
      style={{
        position: "absolute",
        top: -6,
        right: -8,
        width: 22,
        height: 22,
      }}
    >
      <View
        style={{
          position: "absolute",
          width: 6,
          height: 2,
          backgroundColor: "#fdf4eb",
          transform: [{ rotate: "-40deg" }],
          top: 2,
          right: 9,
          borderRadius: 1,
        }}
      />
      <View
        style={{
          position: "absolute",
          width: 7,
          height: 2,
          backgroundColor: "#fdf4eb",
          transform: [{ rotate: "-10deg" }],
          top: 7,
          right: 2,
          borderRadius: 1,
        }}
      />
      <View
        style={{
          position: "absolute",
          width: 6,
          height: 2,
          backgroundColor: "#fdf4eb",
          transform: [{ rotate: "25deg" }],
          top: 14,
          right: 4,
          borderRadius: 1,
        }}
      />
    </View>
  );
}
