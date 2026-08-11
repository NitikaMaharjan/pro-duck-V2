import { getNotes, createNote } from "@server/controllers/note.controller";
import { withErrorHandling } from "@server/utils/withErrorHandling";

export const GET = withErrorHandling(getNotes);
export const POST = withErrorHandling(createNote);
