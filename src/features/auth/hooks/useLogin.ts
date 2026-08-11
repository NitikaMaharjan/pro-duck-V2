import { useMutation } from "@tanstack/react-query";
import * as authService from "../services/auth.service";

/**
 * Owns the server-state side of logging in (the mutation itself, its
 * pending/error state). The backend sets the session cookie directly —
 * there's no token to hand back. Telling the rest of the app "we're now
 * signed in" (re-checking `currentUser`) is `AuthProvider.login()`'s job,
 * called from the form's `onSubmit` after this mutation resolves.
 */
export function useLogin() {
  return useMutation({
    mutationFn: authService.login,
  });
}
