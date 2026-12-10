import { View, Text, Pressable } from "react-native";
import { storeLocatorStyles } from "../../styles";
import type { Store } from "../../constants/stores";

/**
 * A single store row in the store locator list.
 * Displays store name, address, and city/state/pin meta.
 */
export function StoreListItem({ store }: { store: Store }) {
  return (
    <Pressable
      // srNo from Excel is guaranteed unique across all 212 stores
      key={"store-" + store.srNo}
      style={storeLocatorStyles.item}
    >
      <View style={storeLocatorStyles.itemTextCol}>
        <Text style={storeLocatorStyles.itemName}>{store.name}</Text>
        <Text style={storeLocatorStyles.itemAddress}>{store.address}</Text>
        <Text style={storeLocatorStyles.itemMeta}>
          {store.city}, {store.state} - {store.pin}
        </Text>
      </View>
      {/* <View style={storeLocatorStyles.itemMarker} /> */}
    </Pressable>
  );
}
