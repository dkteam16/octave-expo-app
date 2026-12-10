import { View, Text, Pressable } from "react-native";
import { storeLocatorStyles } from "../../styles";
import { OctaveLogo } from "../coupon/OctaveLogo";

/**
 * Store locator header: Back | OCTAVE® | Done.
 */
export function StoreHeader({ onClose }: { onClose: () => void }) {
  return (
    <View style={storeLocatorStyles.header}>
      <Pressable
        style={storeLocatorStyles.backButton}
        onPress={onClose}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text style={storeLocatorStyles.backButtonText}>{"<"}</Text>
      </Pressable>
      <View style={storeLocatorStyles.logoWrapper} pointerEvents="none">
        <OctaveLogo dark />
      </View>
      <Pressable
        style={storeLocatorStyles.doneButton}
        onPress={onClose}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text style={storeLocatorStyles.doneText}>Done</Text>
      </Pressable>
    </View>
  );
}
