import { View, Text, Pressable } from "react-native";
import { storeLocatorStyles } from "../../styles";
import type { Store } from "../../constants/stores";

/**
 * A single store row in the store locator list.
 * Displays store name and full address.
 */
export function StoreListItem({ store }: { store: Store }) {
  return (
    <Pressable
      key={"store-" + (store.id ?? store.srNo)}
      style={storeLocatorStyles.item}
    >
      <View style={storeLocatorStyles.itemTextCol}>
        <Text style={storeLocatorStyles.itemName}>{store.name}</Text>
        <Text style={storeLocatorStyles.itemAddress}>{store.address}</Text>
      </View>
    </Pressable>
  );
}
