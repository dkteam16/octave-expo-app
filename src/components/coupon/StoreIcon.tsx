import { View } from "react-native";

/**
 * Minimal line-art store / shopfront icon matching the design mockup.
 */
export function StoreIcon() {
  return (
    <View
      style={{
        width: 22,
        height: 22,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          width: 18,
          height: 6,
          backgroundColor: "#111111",
          borderTopLeftRadius: 3,
          borderTopRightRadius: 3,
        }}
      />
      <View
        style={{
          width: 16,
          height: 10,
          borderWidth: 1.8,
          borderColor: "#111111",
          borderTopWidth: 0,
          borderBottomLeftRadius: 2,
          borderBottomRightRadius: 2,
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
        <View
          style={{
            width: 5,
            height: 6,
            borderWidth: 1.5,
            borderColor: "#111111",
            borderBottomWidth: 0,
          }}
        />
      </View>
    </View>
  );
}
