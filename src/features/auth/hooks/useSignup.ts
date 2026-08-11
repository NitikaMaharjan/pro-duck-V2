import { useMutation } from "@tanstack/react-query";
import * as authService from "../services/auth.service";

export function useSignup() {
  return useMutation({
    mutationFn: authService.signup,
  });
}
