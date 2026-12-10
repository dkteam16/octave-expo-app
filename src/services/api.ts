import { SITE_URL, BACKEND_API_URL } from "../constants/config";

/**
 * Request timeout in milliseconds.
 */
const REQUEST_TIMEOUT = 10000;

/**
 * Centralized API client. All outbound fetch calls go through this wrapper so
 * base URL, headers, timeouts, and error handling live in one place.
 */
export class ApiClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string = BACKEND_API_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Perform a JSON request with a built-in timeout and consistent error shape.
   */
  async request<T = unknown>(
    path: string,
    options: RequestInit = {}
  ): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

    try {
      const response = await fetch(`${this.baseUrl}${path}`, {
        ...options,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
      });

      const json =
        response.status === 204 || response.status === 205
          ? null
          : (await response.json().catch(() => null));

      if (!response.ok) {
        const error = new Error(
          json && typeof json === "object" && "message" in json
            ? String((json as { message?: string }).message)
            : `Request failed with status ${response.status}`
        );
        (error as { status?: number; data?: unknown }).status = response.status;
        (error as { status?: number; data?: unknown }).data = json;
        throw error;
      }

      return json as T;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * GET helper.
   */
  get<T = unknown>(path: string, headers?: Record<string, string>): Promise<T> {
    return this.request<T>(path, { method: "GET", headers });
  }

  /**
   * POST helper with JSON body.
   */
  post<T = unknown>(
    path: string,
    body: unknown,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.request<T>(path, {
      method: "POST",
      body: JSON.stringify(body),
      headers,
    });
  }
}

/**
 * Singleton API client used across the app.
 */
export const api = new ApiClient();

export { SITE_URL };
