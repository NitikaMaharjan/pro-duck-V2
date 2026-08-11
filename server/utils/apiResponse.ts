import "server-only";
import { NextResponse } from "next/server";

/**
 * Equivalent of produck-backend's `sendSuccess` — same envelope
 * (`{ success: true, data }`), just returning a `NextResponse` instead of
 * calling `res.status().json()`.
 */
export function sendSuccess<T>(data: T, statusCode = 200): NextResponse {
  return NextResponse.json({ success: true, data }, { status: statusCode });
}
