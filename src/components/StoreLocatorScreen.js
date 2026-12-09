import React, { useCallback, useMemo, useState, useEffect } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  TextInput,
  Platform,
  StatusBar as RNStatusBar,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { styles } from "../styles/styles";
import { STORES } from "../constants/stores";

/**
 * Store Locator Screen.
 * Opened from the coupon screen when the user taps "*On Selected Stores Only".
 * Displays all Octave stores (from store list.xlsx) where the coupon can be
 * redeemed, with a search that filters by city, state, and address, plus pagination.
 */
const PAGE_SIZE = 15;

export function StoreLocatorScreen({ onClose }) {
  const insets = useSafeAreaInsets();
  const androidTopOffset =
    Platform.OS === "android" && insets.top === 0
      ? RNStatusBar.currentHeight || 28
      : 0;

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    }
  }, [onClose]);

  // Filter stores by city, state, or address (case-insensitive)
  const filteredStores = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STORES;
    return STORES.filter(
      (store) =>
        (store.city || "").toLowerCase().includes(q) ||
        (store.state || "").toLowerCase().includes(q) ||
        (store.address || "").toLowerCase().includes(q) ||
        (store.name || "").toLowerCase().includes(q)
    );
  }, [query]);

  // Reset to page 1 whenever the search results change
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredStores.length]);

  const totalPages = Math.ceil(filteredStores.length / PAGE_SIZE) || 1;
  // Clamp currentPage within valid range
  const safePage = Math.max(1, Math.min(currentPage, totalPages));
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedStores = filteredStores.slice(startIndex, startIndex + PAGE_SIZE);

  // Keep state in sync with clamped safePage (only when different to avoid loops)
  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage]);

  const handleSearchChange = useCallback((text) => {
    setQuery(text);
  }, []);

  const handleClear = useCallback(() => {
    setQuery("");
  }, []);

  const goToPage = useCallback((page) => {
    const p = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(p);
  }, [totalPages]);

  const handlePrev = useCallback(() => goToPage(safePage - 1), [goToPage, safePage]);
  const handleNext = useCallback(() => goToPage(safePage + 1), [goToPage, safePage]);

  return (
    <View
      style={[
        styles.storeLocatorContainer,
        { paddingTop: androidTopOffset },
      ]}
    >
      {/* Header: Back | OCTAVE | Done */}
      <View style={styles.storeLocatorHeader}>
        <Pressable
          style={styles.storeLocatorBackButton}
          onPress={handleClose}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.storeLocatorBackButtonText}>‹</Text>
        </Pressable>
        <View style={styles.storeLocatorLogoWrapper}>
          <Text style={styles.storeLocatorLogo}>OCTAVE®</Text>
        </View>
        <Pressable
          style={styles.storeLocatorDoneButton}
          onPress={handleClose}
        >
          <Text style={styles.storeLocatorDoneText}>Done</Text>
        </Pressable>
      </View>

      {/* Search bar */}
      <View style={styles.storeLocatorSearchContainer}>
        <Text style={styles.storeLocatorSearchIcon}>🔍</Text>
        <TextInput
          style={styles.storeLocatorSearchInput}
          placeholder="Enter city, state or address"
          placeholderTextColor="#888888"
          value={query}
          onChangeText={handleSearchChange}
          clearButtonMode="while-editing"
          onClear={handleClear}
          autoCapitalize="words"
        />
      </View>

      {/* Results count */}
      <View style={styles.storeLocatorCountContainer}>
        <Text style={styles.storeLocatorCountText}>
          {filteredStores.length} store{filteredStores.length !== 1 ? "s" : ""} found
        </Text>
      </View>

      {/* Store list */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.storeLocatorList}
        contentInsetAdjustmentBehavior="automatic"
      >
        {paginatedStores.length === 0 ? (
          <View style={styles.storeLocatorEmpty}>
            <Text style={styles.storeLocatorEmptyText}>
              No stores match your search
            </Text>
          </View>
        ) : (
          paginatedStores.map((store) => (
            <Pressable
              // srNo from Excel is guaranteed unique across all 212 stores
              key={"store-" + store.srNo}
              style={styles.storeLocatorItem}
            >
              <View style={styles.storeLocatorItemTextCol}>
                <Text style={styles.storeLocatorItemName}>
                  {store.name}
                </Text>
                <Text style={styles.storeLocatorItemAddress}>
                  {store.address}
                </Text>
                <Text style={styles.storeLocatorItemMeta}>
                  {store.city}, {store.state} - {store.pin}
                </Text>
              </View>
              <View style={styles.storeLocatorItemMarker} />
            </Pressable>
          ))
        )}
      </ScrollView>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <View style={styles.storeLocatorPaginationContainer}>
          <Pressable
            style={[
              styles.storeLocatorPaginationButton,
              safePage === 1 && styles.storeLocatorPaginationButtonDisabled,
            ]}
            disabled={safePage === 1}
            onPress={handlePrev}
          >
            <Text
              style={[
                styles.storeLocatorPaginationText,
                safePage === 1 && styles.storeLocatorPaginationTextDisabled,
              ]}
            >
              Prev
            </Text>
          </Pressable>
          <Text style={styles.storeLocatorPaginationPageText}>
            {safePage} of {totalPages}
          </Text>
          <Pressable
            style={[
              styles.storeLocatorPaginationButton,
              safePage === totalPages && styles.storeLocatorPaginationButtonDisabled,
            ]}
            disabled={safePage === totalPages}
            onPress={handleNext}
          >
            <Text
              style={[
                styles.storeLocatorPaginationText,
                safePage === totalPages && styles.storeLocatorPaginationTextDisabled,
              ]}
            >
              Next
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
