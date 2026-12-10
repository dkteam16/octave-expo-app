import { useEffect, useState } from "react";
import NetInfo from "@react-native-community/netinfo";

/**
 * Subscribes to network connectivity changes via @react-native-community/netinfo.
 * Returns `true` when the device is offline (not connected).
 */
export function useConnection(): boolean {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOffline(state.isConnected === false);
    });
    return unsubscribe;
  }, []);

  return isOffline;
}
