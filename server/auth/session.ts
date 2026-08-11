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

const SESSION_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 400;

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
