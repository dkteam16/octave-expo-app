import { useEffect } from "react";
import { Platform, BackHandler } from "react-native";

interface HardwareBackPressEvent {
  readonly type: string;
  readonly timeStamp: number;
}

/**
 * Handles the Android hardware back button.
 *
 * - If `showCoupon` is true and `onCouponBack` returns `true`, the coupon is shown
 *   and the press is handled (prevents app exit).
 * - Otherwise if `canGoBack` is true and `onWebViewBack` is provided, go back in the WebView.
 */
export function useBackHandler({
  canGoBack,
  showCoupon,
  onWebViewBack,
  onCouponBack,
}: {
  canGoBack: boolean;
  showCoupon: boolean;
  onWebViewBack?: () => void;
  onCouponBack?: () => boolean;
}) {
  useEffect(() => {
    if (Platform.OS !== "android") return;

    const handleBackPress = (_event: HardwareBackPressEvent): boolean | undefined => {
      if (showCoupon) {
        return onCouponBack ? onCouponBack() : false;
      }
      if (canGoBack && onWebViewBack) {
        onWebViewBack();
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackPress
    );
    return () => subscription.remove();
  }, [canGoBack, showCoupon, onWebViewBack, onCouponBack]);
}
