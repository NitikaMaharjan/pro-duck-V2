import { z } from "zod";

// Shape of a note as produck-backend actually returns it (see
// server/models/note.model.ts) — a serialized Mongoose document, so it has
// `_id`/`user` rather than a hand-picked API shape.
export const noteSchema = z.object({
  _id: z.string(),
  user: z.string(),
  title: z.string(),
  description: z.string().optional(),
  tag: z.string(),
  date: z.string(),
});

export const noteListSchema = z.array(noteSchema);

export type Note = z.infer<typeof noteSchema>;

/**
 * Mirrors server/validators/note.validator.ts's `createNoteSchema` exactly.
 * The backend defaults `title`/`tag` and allows an empty body, but requiring
 * a title here is a deliberate, slightly stricter client-side UX choice —
 * the backend remains the authoritative, more lenient contract.
 */
export const createNoteFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100, "Title cannot be more than 100 characters"),
  description: z.string().trim().max(5000, "Description cannot be more than 5000 characters").optional(),
  tag: z.string().trim().max(50, "Tag cannot be more than 50 characters").optional(),
});

export type CreateNoteFormInput = z.infer<typeof createNoteFormSchema>;

// Same fields as create; editing an existing note doesn't relax the rules.
export const updateNoteFormSchema = createNoteFormSchema;
export type UpdateNoteFormInput = z.infer<typeof updateNoteFormSchema>;
