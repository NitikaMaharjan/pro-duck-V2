import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as noteService from "../services/note.service";
import { noteKeys } from "./useNotes";
import type { UpdateNoteFormInput } from "../schemas/note.schema";

export function useUpdateNote(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateNoteFormInput) => noteService.updateNote(id, input),
    onSuccess: (updatedNote) => {
      queryClient.invalidateQueries({ queryKey: noteKeys.list() });
      queryClient.setQueryData(noteKeys.detail(id), updatedNote);
    },
  });
}
