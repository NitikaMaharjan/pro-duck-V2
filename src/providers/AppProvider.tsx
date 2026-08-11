"use client";

import { ReactNode } from "react";
import { ThemeMode } from "@/theme/theme";
import ThemeProvider from "./ThemeProvider";
import QueryProvider from "./QueryProvider";
import AuthProvider from "./AuthProvider";

interface AppProviderProps {
  children: ReactNode;
  initialThemeMode: ThemeMode;
}

export default function AppProvider({ children, initialThemeMode, }: AppProviderProps) {
  return (
    <ThemeProvider initialMode={initialThemeMode}>
      <QueryProvider>
        <AuthProvider>
          {children}
        </AuthProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}