import { z } from "zod";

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

export const createNoteFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100, "Title cannot be more than 100 characters"),
  description: z.string().trim().max(5000, "Description cannot be more than 5000 characters").optional(),
  tag: z.string().trim().max(50, "Tag cannot be more than 50 characters").optional(),
});

export type CreateNoteFormInput = z.infer<typeof createNoteFormSchema>;

export const updateNoteFormSchema = createNoteFormSchema;
export type UpdateNoteFormInput = z.infer<typeof updateNoteFormSchema>;
