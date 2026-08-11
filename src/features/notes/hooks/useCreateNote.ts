import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as noteService from "../services/note.service";
import { noteKeys } from "./useNotes";

export function useCreateNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: noteService.createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: noteKeys.list() });
    },
  });
}
