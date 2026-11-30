import { Platform } from "react-native";
import { File, Paths } from "expo-file-system";

let inMemoryDeviceId = null;
let inMemoryCouponClaimed = null;

export function hasClaimedCouponSync() {
  if (inMemoryCouponClaimed !== null) return inMemoryCouponClaimed;

  try {
    const file = new File(Paths.document, "octave_coupon_claimed.txt");
    inMemoryCouponClaimed = Boolean(file.exists);
    return inMemoryCouponClaimed;
  } catch {
    return Boolean(inMemoryCouponClaimed);
  }
}

export async function hasClaimedCoupon() {
  return hasClaimedCouponSync();
}

export function markCouponClaimed() {
  inMemoryCouponClaimed = true;
  try {
    const file = new File(Paths.document, "octave_coupon_claimed.txt");
    file.write("true");
  } catch {
    // Fallback to in-memory flag if filesystem access is unavailable
  }
}

export async function getDeviceId() {
  if (inMemoryDeviceId) return inMemoryDeviceId;

  try {
    const file = new File(Paths.document, "octave_device_id.txt");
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
    // Fallback to in-memory ID if filesystem access is unavailable
    inMemoryDeviceId =
      "octave_" + Platform.OS + "_" + Math.random().toString(36).substring(2, 12);
    return inMemoryDeviceId;
  }
}
