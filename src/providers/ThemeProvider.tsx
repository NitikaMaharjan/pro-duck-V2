"use client";

import { createContext, ReactNode, useContext, useMemo, useState, } from "react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { createAppTheme, THEME_COOKIE_KEY, ThemeMode } from "@/theme/theme";

interface ThemeContextValue {
  mode: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  initialMode: ThemeMode;
}

export default function ThemeProvider({ children, initialMode, }: ThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>(initialMode);

  const theme = useMemo(() => {
    return createAppTheme(mode)
  }, [mode]);

  const toggleTheme = () => {
    setMode((currentMode) => {
      const next = currentMode === "light" ? "dark" : "light";
      document.cookie = `${THEME_COOKIE_KEY}=${next}; path=/; max-age=31536000; SameSite=Lax`;
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useThemeMode must be used inside ThemeProvider"
    );
  }

  return context;
}
