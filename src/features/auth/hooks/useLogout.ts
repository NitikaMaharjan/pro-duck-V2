import { useMutation } from "@tanstack/react-query";
import * as authService from "../services/auth.service";

export function useLogout() {
  return useMutation({
    mutationFn: authService.logout,
  });
}
