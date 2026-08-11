import { useQuery } from "@tanstack/react-query";
import * as noteService from "../services/note.service";
import { noteKeys } from "./useNotes";

export function useNote(id: string) {
  return useQuery({
    queryKey: noteKeys.detail(id),
    queryFn: () => noteService.getNote(id),
  });
}
