import { createTheme } from "@mui/material/styles";

export type ThemeMode = "light" | "dark";

export const THEME_COOKIE_KEY = "produck-theme-mode";

export const createAppTheme = (mode: ThemeMode) =>
  createTheme({
    palette: {
      mode,

      primary: {
        main: "#6366F1",
      },

      secondary: {
        main: "#EC4899",
      },

      background: {
        default: mode === "light" ? "#F8FAFC" : "#121212",
        paper: mode === "light" ? "#FFFFFF" : "#1E1E1E",
      },
    },

    shape: {
      borderRadius: 12,
    },
  });