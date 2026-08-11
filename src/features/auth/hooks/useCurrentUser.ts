import { useQuery } from "@tanstack/react-query";
import * as authService from "../services/auth.service";

export const authKeys = {
  currentUser: ["auth", "currentUser"] as const,
};

/**
 * Fetches the logged-in user's profile. Always runs: with the JWT now in an
 * HttpOnly cookie, the client can't check in advance whether one exists —
 * it just asks the server. A 401 here (no cookie / invalid cookie) means
 * "not signed in", not an application error; `AuthProvider` treats it that
 * way (`isAuthenticated: Boolean(currentUserQuery.data)`).
 */
export function useCurrentUser() {
  return useQuery({
    queryKey: authKeys.currentUser,
    queryFn: authService.fetchCurrentUser,
    retry: false,
  });
}
