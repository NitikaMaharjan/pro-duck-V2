import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { handleApiError } from "./handleApiError";

export function withErrorHandling<Context = unknown>(
  handler: (req: NextRequest, context: Context) => Promise<NextResponse>
) {
  return async (req: NextRequest, context: Context): Promise<NextResponse> => {
    try {
      return await handler(req, context);
    } catch (err) {
      return handleApiError(err);
    }
  };
}
