import { View } from "react-native";

/**
 * Minimal line-art magnifying glass icon matching the design mockup.
 */
export function SearchIcon() {
  return (
    <View style={{ width: 18, height: 18, alignItems: "center", justifyContent: "center" }}>
      <View
        style={{
          width: 12,
          height: 12,
          borderWidth: 2,
          borderColor: "#111111",
          borderRadius: 6,
        }}
      />
      <View
        style={{
          position: "absolute",
          bottom: 1,
          right: 1,
          width: 6,
          height: 2,
          backgroundColor: "#111111",
          transform: [{ rotate: "45deg" }],
        }}
      />
    </View>
  );
}
