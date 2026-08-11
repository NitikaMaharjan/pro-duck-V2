import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { handleApiError } from "./handleApiError";

/**
 * Express 5 (used by produck-backend) automatically forwards any thrown or
 * rejected error from a route handler to its error middleware. Next.js
 * Route Handlers have no such chain, so every handler is wrapped in this
 * helper instead — the try/catch that Express gave us for free.
 */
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
