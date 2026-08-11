import { useQuery } from "@tanstack/react-query";
import * as noteService from "../services/note.service";

// Feature-scoped query keys, same pattern as features/auth/hooks/useCurrentUser.ts.
export const noteKeys = {
  all: ["notes"] as const,
  list: () => [...noteKeys.all, "list"] as const,
  detail: (id: string) => [...noteKeys.all, "detail", id] as const,
};

export function useNotes() {
  return useQuery({
    queryKey: noteKeys.list(),
    queryFn: noteService.getNotes,
  });
}
