import React from "react";
import { View, Text, Pressable } from "react-native";
import { offlineStyles } from "../styles";

export function OfflineScreen({ onRetry }: { onRetry: () => void }) {
  return (
    <View style={offlineStyles.container}>
      <Text style={offlineStyles.brand}>OCTAVE</Text>
      <Text style={offlineStyles.title}>You're Offline</Text>
      <Text style={offlineStyles.text}>
        Please check your internet connection and try again.
      </Text>
      <Pressable style={offlineStyles.retryButton} onPress={onRetry}>
        <Text style={offlineStyles.retryButtonText}>TRY AGAIN</Text>
      </Pressable>
    </View>
  );
}