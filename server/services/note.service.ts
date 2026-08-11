import "server-only";
import Note, { type NoteDocument } from "../models/note.model";
import { ApiError } from "../utils/ApiError";
import type { CreateNoteInput, UpdateNoteInput } from "../validators/note.validator";

const assertOwnership = (note: NoteDocument, userId: string): void => {
  if (note.user.toString() !== userId) {
    throw new ApiError(403, "You are not allowed to access this note.", "FORBIDDEN");
  }
};

export const listNotes = (userId: string): Promise<NoteDocument[]> =>
  Note.find({ user: userId }).sort({ date: -1 });

export const getNoteById = async (noteId: string, userId: string): Promise<NoteDocument> => {
  const note = await Note.findById(noteId);

  if (!note) {
    throw new ApiError(404, "Note not found.", "NOTE_NOT_FOUND");
  }

  assertOwnership(note, userId);
  return note;
};

export const createNote = (userId: string, input: CreateNoteInput): Promise<NoteDocument> =>
  Note.create({ user: userId, ...input });

export const updateNote = async (
  noteId: string,
  userId: string,
  input: UpdateNoteInput
): Promise<NoteDocument> => {
  const note = await Note.findById(noteId);

  if (!note) {
    throw new ApiError(404, "Note not found.", "NOTE_NOT_FOUND");
  }

  assertOwnership(note, userId);

  const updated = await Note.findByIdAndUpdate(
    noteId,
    { $set: { ...input, date: new Date() } },
    { new: true, runValidators: true }
  );

  return updated as NoteDocument;
};

export const deleteNote = async (noteId: string, userId: string): Promise<void> => {
  const note = await Note.findById(noteId);

  if (!note) {
    throw new ApiError(404, "Note not found.", "NOTE_NOT_FOUND");
  }

  assertOwnership(note, userId);
  await Note.findByIdAndDelete(noteId);
};
