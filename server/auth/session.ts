import "server-only";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { serverEnv } from "@/config/env.server";
import { ApiError } from "../utils/ApiError";

interface AuthTokenPayload {
  user: {
    id: string;
  };
}

export const SESSION_COOKIE_NAME = "produck_session";

// ~400 days — the practical maximum most browsers accept for a cookie's
// Max-Age. This mirrors today's "stay signed in until you explicitly log
// out" behavior; it does not add an expiration to the JWT itself (that
// stays non-expiring, unchanged — see README "Authentication Architecture").
const SESSION_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 400;

/**
 * Writes the JWT into an HttpOnly cookie instead of the response body.
 * `secure` is conditional on NODE_ENV because a `Secure` cookie is only
 * ever sent over HTTPS, and local dev runs on plain http://localhost.
 * `sameSite: "lax"` is sufficient CSRF protection for this same-origin app
 * (see README) without needing a separate CSRF token.
 */
export function setSessionCookie(response: NextResponse, token: string): void {
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_COOKIE_MAX_AGE_SECONDS,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.delete(SESSION_COOKIE_NAME);
}

/**
 * Ported from produck-backend's `verifyUserToken` middleware, then adapted
 * again here: the token now comes from the HttpOnly session cookie instead
 * of the `authtoken` header. Same payload shape, same error codes — only
 * the transport changed. Express applied this once per router via
 * `router.use(...)`; Route Handlers have no middleware chain, so each
 * protected controller calls this directly as its first line instead.
 */
export function requireAuth(req: NextRequest): { id: string } {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    throw new ApiError(401, "Access denied. No token provided.", "NO_TOKEN");
  }

  try {
    const data = jwt.verify(token, serverEnv.JWT_SECRET) as AuthTokenPayload;
    return data.user;
  } catch {
    throw new ApiError(401, "Invalid or expired token.", "INVALID_TOKEN");
  }
}
