import { useQuery } from "@tanstack/react-query";
import * as authService from "../services/auth.service";

export const authKeys = {
  currentUser: ["auth", "currentUser"] as const,
};

export function useCurrentUser() {
  return useQuery({
    queryKey: authKeys.currentUser,
    queryFn: authService.fetchCurrentUser,
    retry: false,
  });
}
