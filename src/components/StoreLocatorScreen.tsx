import React, { useCallback, useMemo, useState, useEffect } from "react";
import { View, Text, ScrollView } from "react-native";
import { Platform } from "react-native";
import { StatusBar as RNStatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { storeLocatorStyles } from "../styles";
import { STORES } from "../constants/stores";
import {
  StoreHeader,
  StoreSearchBar,
  StoreListItem,
  StorePagination,
} from "./storeLocator/index";

/**
 * Store Locator Screen - thin coordinator.
 *
 * Opened from the coupon screen when the user taps "*On Selected Stores Only".
 * Displays all Octave stores (from store list.xlsx) where the coupon can be
 * redeemed, with a search that filters by city, state, and address, plus
 * pagination.
 *
 * State and filtering logic live here; presentational pieces are delegated to
 * sub-components (StoreHeader, StoreSearchBar, StoreListItem, StorePagination).
 */
const PAGE_SIZE = 15;

export function StoreLocatorScreen({ onClose }: { onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const androidTopOffset =
    Platform.OS === "android" && insets.top === 0
      ? RNStatusBar.currentHeight || 28
      : 0;

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);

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

  const handleSearchChange = useCallback((text: string) => {
    setQuery(text);
  }, []);

  const goToPage = useCallback((page: number) => {
    const p = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(p);
  }, [totalPages]);

  const handlePrev = useCallback(() => goToPage(safePage - 1), [
    goToPage,
    safePage,
  ]);
  const handleNext = useCallback(() => goToPage(safePage + 1), [
    goToPage,
    safePage,
  ]);

  return (
    <View
      style={[
        storeLocatorStyles.container,
        { paddingTop: androidTopOffset },
      ]}
    >
      {/* Header: Back | OCTAVE | Done */}
      <StoreHeader onClose={handleClose} />

      {/* Search bar */}
      <StoreSearchBar query={query} onChangeText={handleSearchChange} />

      {/* Results count */}
      <View style={storeLocatorStyles.countContainer}>
        <Text style={storeLocatorStyles.countText}>
          {filteredStores.length} store{
            filteredStores.length !== 1 ? "s" : ""
          } found
        </Text>
      </View>

      {/* Store list */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={storeLocatorStyles.list}
        contentInsetAdjustmentBehavior="automatic"
      >
        {paginatedStores.length === 0 ? (
          <View style={storeLocatorStyles.empty}>
            <Text style={storeLocatorStyles.emptyText}>
              No stores match your search
            </Text>
          </View>
        ) : (
          paginatedStores.map((store) => (
            <StoreListItem key={"store-" + store.srNo} store={store} />
          ))
        )}
      </ScrollView>

      {/* Pagination controls */}
      <StorePagination
        currentPage={safePage}
        totalPages={totalPages}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </View>
  );
}
