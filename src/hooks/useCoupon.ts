import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Clipboard, Platform, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getDeviceId, markCouponClaimed } from "../utils/deviceId";
import {
  claimOnlineCoupon,
  claimOfflineCoupon,
} from "../services/couponService";

export type CouponStep = "select" | "online" | "offline";

const ONLINE_CODE = "APPFIRST300";

export interface UseCouponReturn {
  step: CouponStep;
  setStep: (step: CouponStep) => void;
  copied: boolean;
  storeCode: string | null;
  loadingStoreCode: boolean;
  androidTopOffset: number;
  handleCopyCode: (code?: string | null) => void;
  handleSelectOnline: () => void;
  handleSelectOffline: () => void;
  handleShopNow: () => void;
  handleContinueApp: () => void;
}

/**
 * Encapsulates all coupon state and API orchestration for the 3-step coupon flow:
 * 1. "select" - Welcome screen with hero photo, ₹300 OFF ticket, and Use Online / Use Offline options
 * 2. "online" - Online offer ready with shopping bag illustration, APPFIRST300 code, and Shop Now CTA
 * 3. "offline" - In-store offer ready with storefront illustration, barcode, and store code
 */
export function useCoupon(): UseCouponReturn {
  const insets = useSafeAreaInsets();
  const androidTopOffset =
    Platform.OS === "android" && insets.top === 0
      ? StatusBar.currentHeight || 28
      : 0;

  const [step, setStep] = useState<CouponStep>("select");
  const [copied, setCopied] = useState(false);
  const [storeCode, setStoreCode] = useState<string | null>(null);
  const [loadingStoreCode, setLoadingStoreCode] = useState(false);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef(true);

  const handleStepChange = useCallback(
    (newStep: CouponStep) => {
      setStep(newStep);
      setCopied(false);
    },
    []
  );

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const handleCopyCode = useCallback(
    (code: string | null = ONLINE_CODE) => {
      if (!code) return;
      if (code === ONLINE_CODE) {
        markCouponClaimed();
      }
      try {
        Clipboard.setString(code);
        setCopied(true);
        if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
        copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
      } catch {
        // safe fallback
      }
    },
    []
  );

  const handleSelectOnline = useCallback(() => {
    // Transition immediately for snappy UX, and persist deviceId on the backend
    // in the background (best-effort / fail-safe).
    handleStepChange("online");

    getDeviceId()
      .then((deviceId) => claimOnlineCoupon(deviceId))
      .catch(() => {
        // Ignore backend errors; the online code remains usable.
      });
  }, [handleStepChange]);

  const handleSelectOffline = useCallback(async () => {
    if (storeCode) {
      handleStepChange("offline");
      return;
    }

    setLoadingStoreCode(true);
    try {
      const deviceId = await getDeviceId();
      const { couponCode, replaced, message } = await claimOfflineCoupon(
        deviceId
      );

      if (!isMountedRef.current) return;

      if (couponCode) {
        setStoreCode(couponCode);

        if (replaced) {
          Alert.alert(
            "Code Updated!",
            "That store code was just claimed! We have assigned you a brand new unique store code."
          );
        }
        handleStepChange("offline");
      } else {
        Alert.alert(
          "Notice",
          message || "No store coupons are currently available."
        );
      }
    } catch {
      if (!isMountedRef.current) return;
      Alert.alert(
        "Connection Error",
        "Could not reach coupon service. Please try again."
      );
    } finally {
      if (isMountedRef.current) {
        setLoadingStoreCode(false);
      }
    }
  }, [storeCode, handleStepChange]);

  const handleShopNow = useCallback(() => {
    try {
      Clipboard.setString(ONLINE_CODE);
    } catch {}
  }, []);

  const handleContinueApp = useCallback(() => {
    try {
      if (storeCode) {
        Clipboard.setString(storeCode);
      }
    } catch {}
  }, [storeCode]);

  return {
    step,
    setStep,
    copied,
    storeCode,
    loadingStoreCode,
    androidTopOffset,
    handleCopyCode,
    handleSelectOnline,
    handleSelectOffline,
    handleShopNow,
    handleContinueApp,
  };
}
