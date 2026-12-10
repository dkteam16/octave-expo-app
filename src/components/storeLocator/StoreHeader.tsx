import { View, Text, Pressable } from "react-native";
import { storeLocatorStyles } from "../../styles";

/**
 * Store locator header: Back | OCTAVE | Done.
 */
export function StoreHeader({ onClose }: { onClose: () => void }) {
  return (
    <View style={storeLocatorStyles.header}>
      <Pressable
        style={storeLocatorStyles.backButton}
        onPress={onClose}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text style={storeLocatorStyles.backButtonText}>‹</Text>
      </Pressable>
      <View style={storeLocatorStyles.logoWrapper}>
        <Text style={storeLocatorStyles.logo}>OCTAVE®</Text>
      </View>
      <Pressable style={storeLocatorStyles.doneButton} onPress={onClose}>
        <Text style={storeLocatorStyles.doneText}>Done</Text>
      </Pressable>
    </View>
  );
}
