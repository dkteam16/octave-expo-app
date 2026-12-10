import { Text, View } from "react-native";
import { couponStyles } from "../../styles";

/**
 * Brand wordmark with superscript ® matching the Octave header.
 */
export function OctaveLogo({ dark = false }: { dark?: boolean }) {
  return (
    <View style={couponStyles.brandRow}>
      <Text style={dark ? couponStyles.brandTextDark : couponStyles.brandTextWhite}>
        OCTAVE
      </Text>
      <Text style={dark ? couponStyles.brandRegDark : couponStyles.brandRegWhite}>
        ®
      </Text>
    </View>
  );
}
