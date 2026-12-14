import { View } from "react-native";
import { couponStyles } from "../../styles";

/**
 * Crisp vertical barcode generator for in-store redemption.
 */
export function BarcodeGraphic() {
  const bars = [
    3, 1, 1, 2, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1,
    2, 1, 3, 1, 4, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 1, 2,
    1, 3, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 4, 2, 1, 3, 2,
  ];

  return (
    <View style={couponStyles.barcodeRow}>
      {bars.map((width, idx) => (
        <View
          key={idx}
          style={{
            width,
            height: 76,
            backgroundColor: idx % 2 === 0 ? "#111111" : "#ffffff",
          }}
        />
      ))}
    </View>
  );
}
