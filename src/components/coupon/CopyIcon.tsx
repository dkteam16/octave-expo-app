import { View } from "react-native";

/**
 * Minimal copy icon (two overlapping rectangles).
 */
export function CopyIcon() {
  return (
    <View style={{ width: 18, height: 18, position: "relative" }}>
      <View
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 12,
          height: 12,
          borderWidth: 1.6,
          borderColor: "#111111",
          borderRadius: 2.5,
          backgroundColor: "#fcf0e6",
        }}
      />
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 12,
          height: 12,
          borderWidth: 1.6,
          borderColor: "#111111",
          borderRadius: 2.5,
          backgroundColor: "#fcf0e6",
        }}
      />
    </View>
  );
}
