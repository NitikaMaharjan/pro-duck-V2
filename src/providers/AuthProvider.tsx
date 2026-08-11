"use client";

import { createContext, ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useCurrentUser, authKeys } from "@/features/auth/hooks/useCurrentUser";
import { useLogout } from "@/features/auth/hooks/useLogout";
import type { User } from "@/features/auth/schemas/auth.schema";

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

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
