import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { StatusBar as RNStatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { storeLocatorStyles } from "../styles";
import type { Store } from "../constants/stores";
import {
  fetchStoreLocations,
  type StoreLocationsParams,
} from "../services/storeService";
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
 * Displays Octave stores fetched from the backend API where the coupon can be
 * redeemed, with a search that filters by city, state, and address, plus
 * pagination.
 *
 * The backend handles filtering (status, model, city, search) and pagination
 * (page, limit). This component orchestrates state and delegates UI to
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
  const [page, setPage] = useState<number>(1);
  const [stores, setStores] = useState<Store[]>([]);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    }
  }, [onClose]);

  const fetchStores = useCallback(async () => {
    setLoading(true);
    setError(null);

    const params: StoreLocationsParams = {
      page,
      limit: PAGE_SIZE,
      status: "active",
      model: "COCO",
      search: query.trim() || undefined,
    };

    try {
      const response = await fetchStoreLocations(params);
      // Defensive defaults in case backend returns missing/undefined fields
      setStores(response.stores || []);
      setTotalPages(response.totalPages || 1);
      setTotal(response.total || 0);
    } catch (err) {
      console.error("Failed to load stores:", err);
      const detail = err instanceof Error ? err.message : String(err);
      setError(`Failed to load stores (${detail}). Please try again.`);
    } finally {
      setLoading(false);
    }
  }, [page, query]);

  // Reset to page 1 whenever the search query changes
  useEffect(() => {
    setPage(1);
  }, [query]);

  // Fetch stores whenever page or query changes
  useEffect(() => {
    fetchStores();
  }, [fetchStores]);

  const handleSearchChange = useCallback((text: string) => {
    setQuery(text);
  }, []);

  const handlePrev = useCallback(() => {
    setPage((p) => Math.max(1, p - 1));
  }, []);

  const handleNext = useCallback(() => {
    setPage((p) => Math.min(totalPages, p + 1));
  }, [totalPages]);

  // Loading state
  if (loading) {
    return (
      <View
        style={[
          storeLocatorStyles.container,
          { paddingTop: androidTopOffset },
        ]}
      >
        <StoreHeader onClose={handleClose} />
        <StoreSearchBar query={query} onChangeText={handleSearchChange} />
        <View style={storeLocatorStyles.list}>
          <ActivityIndicator size="large" color="#111111" />
        </View>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View
        style={[
          storeLocatorStyles.container,
          { paddingTop: androidTopOffset },
        ]}
      >
        <StoreHeader onClose={handleClose} />
        <StoreSearchBar query={query} onChangeText={handleSearchChange} />
        <View style={storeLocatorStyles.empty}>
          <Text style={storeLocatorStyles.emptyText}>{error}</Text>
        </View>
      </View>
    );
  }

  // Success state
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
          {total || 0} store{(total || 0) !== 1 ? "s" : ""} found
        </Text>
      </View>

      {/* Store list */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={storeLocatorStyles.list}
        contentInsetAdjustmentBehavior="automatic"
      >
        {stores.length === 0 ? (
          <View style={storeLocatorStyles.empty}>
            <Text style={storeLocatorStyles.emptyText}>
              No stores match your search
            </Text>
          </View>
        ) : (
          stores.map((store) => (
            <StoreListItem
              key={"store-" + (store.id ?? store.srNo)}
              store={store}
            />
          ))
        )}
      </ScrollView>

      {/* Pagination controls */}
      <StorePagination
        currentPage={page}
        totalPages={totalPages}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </View>
  );
}
