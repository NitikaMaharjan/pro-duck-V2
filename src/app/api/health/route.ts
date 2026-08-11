import { NextResponse } from "next/server";

// Equivalent of produck-backend's inline `GET /api/health` handler in app.ts.
export async function GET() {
  return NextResponse.json({ success: true, data: { status: "ok" } });
}
