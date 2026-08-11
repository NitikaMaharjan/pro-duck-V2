/**
 * Mirrors the envelope produck-backend always responds with (see
 * produck-backend/src/utils/apiResponse.ts and src/middleware/error.middleware.ts).
 * Modeling it as a discriminated union on `success` lets TypeScript narrow
 * `data` vs `error` for us instead of us checking shapes by hand.
 */
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    message: string;
    code: string;
    details?: unknown;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

export interface RequestOptions {
  headers?: HeadersInit;
  signal?: AbortSignal;
}

/**
 * Thrown by the API client for both transport failures (network down) and
 * API-level failures (`success: false`). `status` is 0 for the former, which
 * lets callers tell "the server rejected this" apart from "we never reached it".
 */
export class ApiClientError extends Error {
  status: number;
  code: string;
  details?: unknown;

  constructor(status: number, message: string, code: string, details?: unknown) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}
