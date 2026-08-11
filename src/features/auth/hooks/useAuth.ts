import { useContext } from "react";
import { AuthContext } from "@/providers/AuthProvider";

/**
 * `AuthProvider` (in src/providers, mounted once in the root layout — same
 * tier as ThemeProvider/QueryProvider) owns the actual token/user state.
 * This hook is the feature-facing way to read it, so the rest of
 * features/auth (and any page) depends on `@/features/auth`, not on the
 * provider's internals directly.
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
