import { api } from "./api";
import { getDeviceId } from "../utils/deviceId";

/**
 * Shape of the device-check response from `/user-devices/device/:deviceId`.
 */
export interface DeviceCheckResponse {
  success: boolean;
  data: unknown;
}

/**
 * Shape of the offline coupon claim response from `/coupons/claim-offline`.
 */
export interface OfflineClaimResponse {
  success: boolean;
  data?: {
    coupon?: {
      coupon_code: string;
    };
    replaced?: boolean;
  };
  message?: string;
}

/**
 * Check whether a device has already been registered on the backend.
 * Returns `true` when the device is found (success === true && data != null).
 */
export async function checkDevice(deviceId: string): Promise<boolean> {
  const response = await api.get<DeviceCheckResponse>(
    `/user-devices/device/${encodeURIComponent(deviceId)}`
  );

  return response?.success === true && response?.data != null;
}

/**
 * Claim an online coupon for the given device.
 */
export async function claimOnlineCoupon(
  deviceId: string
): Promise<{ success: boolean }> {
  await api.post("/coupons/claim-online", { deviceId });
  return { success: true };
}

/**
 * Claim an offline (store) coupon for the given device.
 * Returns the coupon code and replaced flag; `message` is set when the API
 * returns an unsuccessful response (non-network error).
 */
export async function claimOfflineCoupon(
  deviceId: string
): Promise<{
  couponCode: string | null;
  replaced: boolean;
  message?: string;
}> {
  const response = await api.post<OfflineClaimResponse>(
    "/coupons/claim-offline",
    { deviceId }
  );

  return {
    couponCode: response.data?.coupon?.coupon_code ?? null,
    replaced: Boolean(response.data?.replaced),
    ...(response.success ? {} : { message: response.message }),
  };
}

/**
 * Resolve the device ID and run a device check. Used at app launch to decide
 * whether to show the coupon screen.
 */
export async function resolveDeviceAndCheck(): Promise<{
  deviceId: string;
  deviceFound: boolean;
}> {
  const deviceId = await getDeviceId();
  const deviceFound = await checkDevice(deviceId);
  return { deviceId, deviceFound };
}
