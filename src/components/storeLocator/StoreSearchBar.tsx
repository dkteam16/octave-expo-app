import { View, TextInput } from "react-native";
import { storeLocatorStyles } from "../../styles";
import { SearchIcon } from "./SearchIcon";

/**
 * Search bar for the store locator.
 * Filters stores by city, state, address, or name.
 */
export function StoreSearchBar({
  query,
  onChangeText,
}: {
  query: string;
  onChangeText: (text: string) => void;
}) {
  return (
    <View style={storeLocatorStyles.searchContainer}>
      <View style={storeLocatorStyles.searchIcon}>
        <SearchIcon />
      </View>
      <TextInput
        style={storeLocatorStyles.searchInput}
        placeholder="Enter city, state or address"
        placeholderTextColor="#888888"
        value={query}
        onChangeText={onChangeText}
        clearButtonMode="while-editing"
        autoCapitalize="words"
      />
    </View>
  );
}
