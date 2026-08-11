import "server-only";
import { NextRequest } from "next/server";
import type { ZodType } from "zod";
import { connectDB } from "../config/db";
import * as noteService from "../services/note.service";
import { requireAuth } from "../auth/session";
import { createNoteSchema, updateNoteSchema } from "../validators/note.validator";
import { ApiError } from "../utils/ApiError";
import { sendSuccess } from "../utils/apiResponse";

// Ported from produck-backend's `validateBody` middleware — same Zod schemas,
// same "invalid body" error shape, called directly instead of chained via
// `router.post(path, validateBody(schema), controller)`.
async function parseBody<T>(req: NextRequest, schema: ZodType<T>): Promise<T> {
  const json = await req.json();
  const result = schema.safeParse(json);

  if (!result.success) {
    throw new ApiError(400, "Invalid request body.", "VALIDATION_ERROR", result.error.flatten());
  }

  return result.data;
}

export async function getNotes(req: NextRequest) {
  await connectDB();
  const user = requireAuth(req);
  const notes = await noteService.listNotes(user.id);
  return sendSuccess(notes);
}

export async function getNote(req: NextRequest, id: string) {
  await connectDB();
  const user = requireAuth(req);
  const note = await noteService.getNoteById(id, user.id);
  return sendSuccess(note);
}

export async function createNote(req: NextRequest) {
  await connectDB();
  const user = requireAuth(req);
  const body = await parseBody(req, createNoteSchema);
  const note = await noteService.createNote(user.id, body);
  return sendSuccess(note, 201);
}

export async function updateNote(req: NextRequest, id: string) {
  await connectDB();
  const user = requireAuth(req);
  const body = await parseBody(req, updateNoteSchema);
  const note = await noteService.updateNote(id, user.id, body);
  return sendSuccess(note);
}

export async function deleteNote(req: NextRequest, id: string) {
  await connectDB();
  const user = requireAuth(req);
  await noteService.deleteNote(id, user.id);
  return sendSuccess(null);
}
