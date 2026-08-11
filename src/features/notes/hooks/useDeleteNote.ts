import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as noteService from "../services/note.service";
import { noteKeys } from "./useNotes";

export function useDeleteNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => noteService.deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: noteKeys.list() });
    },
  });
}
