import { api } from "./api";
import type { Store } from "../constants/stores";

/**
 * Raw store item returned by GET /api/store-locations
 */
interface BackendStoreLocation {
  id: string | number;
  store_code: string;
  store_name: string;
  address: string;
  city: string;
  state: string | null;
  pin_code: string | null;
  model: string;
  status?: string;
}

/**
 * Raw envelope returned by GET /api/store-locations
 */
interface BackendStoreLocationsResponse {
  success: boolean;
  message?: string;
  data?: BackendStoreLocation[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
  };
}

/**
 * Normalized response shape consumed by the Store Locator UI
 */
export interface StoreLocationsResponse {
  stores: Store[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Query parameters for the store-locations endpoint.
 * Matches your curl example:
 *   curl "http://localhost:5000/api/store-locations?page=1&limit=20&status=active&model=COCO&city=New%20Delhi&search=Connaught"
 */
export interface StoreLocationsParams {
  page?: number;
  limit?: number;
  status?: string;
  model?: string;
  city?: string;
  search?: string;
}

/**
 * Fetch store locations from the backend.
 * The backend handles filtering (status, model, city, search) and pagination (page, limit).
 */
export async function fetchStoreLocations(
  params: StoreLocationsParams = {}
): Promise<StoreLocationsResponse> {
  const queryParams = new URLSearchParams();

  if (params.page !== undefined) {
    queryParams.append("page", String(params.page));
  }
  if (params.limit !== undefined) {
    queryParams.append("limit", String(params.limit));
  }
  if (params.status) {
    queryParams.append("status", params.status);
  }
  if (params.model) {
    queryParams.append("model", params.model);
  }
  if (params.city) {
    queryParams.append("city", params.city);
  }
  if (params.search) {
    queryParams.append("search", params.search);
  }

  const response = await api.get<BackendStoreLocationsResponse>(
    `/store-locations?${queryParams.toString()}`
  );

  const page = response?.meta?.page ?? params.page ?? 1;
  const limit = response?.meta?.limit ?? params.limit ?? 15;
  const stores: Store[] = (response?.data ?? []).map((item, index) => ({
    srNo: (page - 1) * limit + index + 1,
    id: item.id,
    name: item.store_name,
    code: item.store_code,
    address: item.address,
    city: item.city,
    state: item.state,
    pin: item.pin_code,
    model: item.model,
  }));

  return {
    stores,
    total: response?.meta?.total ?? stores.length,
    page,
    limit,
    totalPages: response?.meta?.totalPages ?? 1,
  };
}
