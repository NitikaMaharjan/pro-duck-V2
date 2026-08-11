import { useMutation } from "@tanstack/react-query";
import * as authService from "../services/auth.service";

/**
 * Same shape as useLogin/useRegister — the mutation itself only calls the
 * backend (which clears the HttpOnly cookie); AuthProvider.logout() is what
 * clears the cached `currentUser` query afterward.
 */
export function useLogout() {
  return useMutation({
    mutationFn: authService.logout,
  });
}
