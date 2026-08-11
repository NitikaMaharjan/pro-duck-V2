import { apiClient } from "@/lib/api";
import { noteSchema, noteListSchema, type Note, type CreateNoteFormInput, type UpdateNoteFormInput } from "../schemas/note.schema";

export async function getNotes(): Promise<Note[]> {
  const data = await apiClient.get("/notes");
  return noteListSchema.parse(data);
}

export async function getNote(id: string): Promise<Note> {
  const data = await apiClient.get(`/notes/${id}`);
  return noteSchema.parse(data);
}

export async function createNote(input: CreateNoteFormInput): Promise<Note> {
  const data = await apiClient.post("/notes", input);
  return noteSchema.parse(data);
}

export async function updateNote(id: string, input: UpdateNoteFormInput): Promise<Note> {
  const data = await apiClient.patch(`/notes/${id}`, input);
  return noteSchema.parse(data);
}

export async function deleteNote(id: string): Promise<void> {
  await apiClient.delete(`/notes/${id}`);
}
