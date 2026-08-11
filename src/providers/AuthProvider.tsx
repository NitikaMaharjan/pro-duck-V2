"use client";

import { createContext, ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useCurrentUser, authKeys } from "@/features/auth/hooks/useCurrentUser";
import { useLogout } from "@/features/auth/hooks/useLogout";
import type { User } from "@/features/auth/schemas/auth.schema";

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  /** True while the initial "who am I" check is in flight. */
  isLoading: boolean;
  /** Call after a successful login/register mutation resolves. */
  login: () => void;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * The JWT now lives in an HttpOnly cookie (see
 * server/controllers/auth.controller.ts, server/auth/session.ts) — this
 * provider has no way to read it, and shouldn't try to. There's nothing
 * left to synchronize from `localStorage` (the old `useSyncExternalStore`
 * setup is gone entirely), so auth state is simply "what did
 * `GET /auth/fetchuserdetails` say, using whatever cookie the browser sent
 * automatically."
 *
 * `login()` takes no token — it just tells TanStack Query "go check
 * `currentUser` again," since the cookie was already set by the login/
 * register response itself. `logout()` calls the backend (only the server
 * can clear an HttpOnly cookie) and then drops the cached user.
 */
export default function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();
  const currentUserQuery = useCurrentUser();
  const logoutMutation = useLogout();

  const login = () => {
    queryClient.invalidateQueries({ queryKey: authKeys.currentUser });
  };

  const logout = async () => {
    await logoutMutation.mutateAsync();
    queryClient.removeQueries({ queryKey: authKeys.currentUser });
  };

  const value: AuthContextValue = {
    user: currentUserQuery.data ?? null,
    isAuthenticated: Boolean(currentUserQuery.data),
    isLoading: currentUserQuery.isPending,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
