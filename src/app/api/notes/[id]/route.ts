import { NextRequest } from "next/server";
import { getNote, updateNote, deleteNote } from "@server/controllers/note.controller";
import { withErrorHandling } from "@server/utils/withErrorHandling";

// Dynamic route params are async in this Next.js version — `context.params`
// is a `Promise` that must be awaited before use (same as `app/example/[id]/page.tsx`
// in the original skeleton). This is the one bit of Next-specific plumbing
// each route.ts adds; note.controller.ts's functions themselves take a plain
// `id: string`, same shape as produck-backend's `req.params.id`.
type RouteContext = { params: Promise<{ id: string }> };

export const GET = withErrorHandling<RouteContext>(async (req: NextRequest, { params }) => {
  const { id } = await params;
  return getNote(req, id);
});

export const PATCH = withErrorHandling<RouteContext>(async (req: NextRequest, { params }) => {
  const { id } = await params;
  return updateNote(req, id);
});

export const DELETE = withErrorHandling<RouteContext>(async (req: NextRequest, { params }) => {
  const { id } = await params;
  return deleteNote(req, id);
});
