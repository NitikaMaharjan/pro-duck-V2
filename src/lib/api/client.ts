import { ApiClientError, type ApiResponse, type HttpMethod, type RequestOptions } from "./types";

/**
 * Thin fetch wrapper. It knows how to reach the API and how to unwrap the
 * `{ success, data }` / `{ success: false, error }` envelope — nothing about
 * any specific feature. Feature services call this; they never call `fetch`
 * directly, so the base path, headers, and error shape stay in one place.
 *
 * The API now lives inside this same Next.js app (`src/app/api/**`), so
 * requests are same-origin relative paths — no configurable base URL is
 * needed (see README "Environment variables"). Authentication rides along
 * as an HttpOnly cookie the browser attaches automatically — this file
 * never reads or sets a token itself (see README "Authentication
 * Architecture"). `credentials: "same-origin"` is already `fetch`'s
 * default for same-origin requests; it's spelled out here so the
 * cookie-carrying boundary is visible in the code, not an invisible
 * default.
 */
async function request<T>(method: HttpMethod, path: string, body?: unknown, options?: RequestOptions): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`/api${path}`, {
      method,
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: options?.signal,
    });
  } catch {
    throw new ApiClientError(0, "Unable to reach the server.", "NETWORK_ERROR");
  }

  const payload = (await response.json().catch(() => null)) as ApiResponse<T> | null;

  if (!payload || !payload.success) {
    throw new ApiClientError(
      response.status,
      payload?.error.message ?? "Unexpected server response.",
      payload?.error.code ?? "UNKNOWN_ERROR",
      payload?.error.details
    );
  }

  return payload.data;
}

export const apiClient = {
  get: <T>(path: string, options?: RequestOptions) => request<T>("GET", path, undefined, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) => request<T>("POST", path, body, options),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) => request<T>("PATCH", path, body, options),
  delete: <T>(path: string, options?: RequestOptions) => request<T>("DELETE", path, undefined, options),
};
