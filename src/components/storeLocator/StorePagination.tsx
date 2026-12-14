import { View, Text, Pressable } from "react-native";
import { storeLocatorStyles } from "../../styles";

/**
 * Pagination controls for the store locator.
 * Shows Prev / page X of Y / Next buttons.
 */
export function StorePagination({
  currentPage,
  totalPages,
  onPrev,
  onNext,
}: {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  if (totalPages <= 1) return null;

  return (
    <View style={storeLocatorStyles.paginationContainer}>
      <Pressable
        style={[
          storeLocatorStyles.paginationButton,
          isFirstPage && storeLocatorStyles.paginationButtonDisabled,
        ]}
        disabled={isFirstPage}
        onPress={onPrev}
      >
        <Text
          style={[
            storeLocatorStyles.paginationText,
            isFirstPage && storeLocatorStyles.paginationTextDisabled,
          ]}
        >
          Prev
        </Text>
      </Pressable>
      <Text style={storeLocatorStyles.paginationPageText}>
        {currentPage} of {totalPages}
      </Text>
      <Pressable
        style={[
          storeLocatorStyles.paginationButton,
          isLastPage && storeLocatorStyles.paginationButtonDisabled,
        ]}
        disabled={isLastPage}
        onPress={onNext}
      >
        <Text
          style={[
            storeLocatorStyles.paginationText,
            isLastPage && storeLocatorStyles.paginationTextDisabled,
          ]}
        >
          Next
        </Text>
      </Pressable>
    </View>
  );
}
