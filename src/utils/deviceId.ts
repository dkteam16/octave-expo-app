import { Platform } from "react-native";
import { File, Paths } from "expo-file-system";
import * as Application from "expo-application";
import * as SecureStore from "expo-secure-store";

const DEVICE_ID_KEY = "octave_device_id";
const DEVICE_ID_FILE = "octave_device_id.txt";
const COUPON_CLAIMED_FILE = "octave_coupon_claimed.txt";

let inMemoryDeviceId: string | null = null;
let inMemoryCouponClaimed: boolean | null = null;

export function hasClaimedCouponSync(): boolean {
  if (inMemoryCouponClaimed !== null) return inMemoryCouponClaimed;

  try {
    const file = new File(Paths.document, COUPON_CLAIMED_FILE);
    inMemoryCouponClaimed = Boolean(file.exists);
    return inMemoryCouponClaimed;
  } catch {
    return Boolean(inMemoryCouponClaimed);
  }
}

export async function hasClaimedCoupon(): Promise<boolean> {
  return hasClaimedCouponSync();
}

export function markCouponClaimed(): void {
  inMemoryCouponClaimed = true;
  try {
    const file = new File(Paths.document, COUPON_CLAIMED_FILE);
    file.write("true");
  } catch {
    // Fallback to in-memory flag if filesystem access is unavailable
  }
}

export async function getDeviceId(): Promise<string> {
  if (inMemoryDeviceId) return inMemoryDeviceId;

  // 1. Android: ANDROID_ID persists across app uninstall/reinstall (per signing key)
  if (Platform.OS === "android") {
    try {
      const androidId: string | null = Application.getAndroidId();
      if (androidId) {
        inMemoryDeviceId = `octave_android_${androidId}`;
        return inMemoryDeviceId;
      }
    } catch {
      // Fall through to filesystem fallback
    }
  }

  // 2. iOS (and fallback): Keychain via SecureStore survives app uninstall/reinstall
  if (Platform.OS === "ios") {
    try {
      const storedKeychainId: string | null = await SecureStore.getItemAsync(
        DEVICE_ID_KEY
      );
      if (storedKeychainId) {
        inMemoryDeviceId = storedKeychainId;
        return inMemoryDeviceId;
      }

      const vendorId: string | null = await Application.getIosIdForVendorAsync().catch(() => null);
      const generated = vendorId
        ? `octave_ios_${vendorId}`
        : `octave_ios_${Math.random().toString(36).substring(2, 12)}`;

      await SecureStore.setItemAsync(DEVICE_ID_KEY, generated);
      inMemoryDeviceId = generated;
      return inMemoryDeviceId;
    } catch {
      // Fall through to filesystem fallback
    }
  }

  // 3. Filesystem fallback (if native ID / Keychain is unavailable)
  try {
    const file = new File(Paths.document, DEVICE_ID_FILE);
    if (file.exists) {
      const stored = (await file.text()).trim();
      if (stored) {
        inMemoryDeviceId = stored;
        return inMemoryDeviceId;
      }
    }

    const generated =
      "octave_" + Platform.OS + "_" + Math.random().toString(36).substring(2, 12);
    file.write(generated);
    inMemoryDeviceId = generated;
    return inMemoryDeviceId;
  } catch {
    inMemoryDeviceId =
      "octave_" + Platform.OS + "_" + Math.random().toString(36).substring(2, 12);
    return inMemoryDeviceId;
  }
}
