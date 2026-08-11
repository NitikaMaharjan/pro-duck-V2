import "server-only";
import { NextResponse } from "next/server";

export function sendSuccess<T>(data: T, statusCode = 200): NextResponse {
  return NextResponse.json({ success: true, data }, { status: statusCode });
}
