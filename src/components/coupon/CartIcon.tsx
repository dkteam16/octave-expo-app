import { View } from "react-native";

/**
 * Minimal line-art shopping cart icon matching the design mockup.
 */
export function CartIcon() {
  return (
    <View style={{ width: 22, height: 22, justifyContent: "center" }}>
      <View
        style={{
          width: 17,
          height: 11,
          borderWidth: 1.8,
          borderColor: "#111111",
          borderTopWidth: 0,
          borderBottomLeftRadius: 3,
          borderBottomRightRadius: 3,
          marginLeft: 4,
          marginBottom: 2,
        }}
      />
      <View
        style={{
          flexDirection: "row",
          width: 13,
          justifyContent: "space-between",
          marginLeft: 6,
        }}
      >
        <View
          style={{
            width: 3.5,
            height: 3.5,
            borderRadius: 2,
            backgroundColor: "#111111",
          }}
        />
        <View
          style={{
            width: 3.5,
            height: 3.5,
            borderRadius: 2,
            backgroundColor: "#111111",
          }}
        />
      </View>
      <View
        style={{
          position: "absolute",
          top: 3.5,
          left: 1,
          width: 4.5,
          height: 1.8,
          backgroundColor: "#111111",
        }}
      />
    </View>
  );
}
