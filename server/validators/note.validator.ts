import "server-only";
import { z } from "zod";

export const createNoteSchema = z.object({
  title: z.string().trim().min(1).max(100).optional(),
  description: z.string().trim().max(5000).optional(),
  tag: z.string().trim().min(1).max(50).optional(),
});

export const updateNoteSchema = createNoteSchema.refine((data) => Object.keys(data).length > 0, {
  message: "At least one field (title, description, tag) must be provided.",
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
