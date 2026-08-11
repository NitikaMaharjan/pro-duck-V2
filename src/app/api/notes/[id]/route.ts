import { NextRequest } from "next/server";
import { getNote, updateNote, deleteNote } from "@server/controllers/note.controller";
import { withErrorHandling } from "@server/utils/withErrorHandling";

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
