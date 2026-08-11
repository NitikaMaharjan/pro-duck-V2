"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useThemeMode } from "@/providers/ThemeProvider";
import { useAuth } from "@/features/auth";

/**
 * Only rendered inside `(protected)/layout.tsx`, so `useAuth()` here is
 * always past its loading check by the time this mounts. Logout now needs a
 * server round trip — only the server can clear an HttpOnly cookie — so
 * `handleLogout` awaits it before navigating away.
 */
export function AppHeader() {
  const { mode, toggleTheme } = useThemeMode();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await auth.logout();
    router.push("/login");
  };

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar sx={{ gap: 1 }}>
        <Typography component={Link} href="/notes" variant="h6" color="primary" sx={{ flexGrow: 1, textDecoration: "none" }}>
          Produck
        </Typography>

        <IconButton onClick={toggleTheme} aria-label="Toggle color mode">
          {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
        </IconButton>

        <Button onClick={handleLogout}>Log out</Button>
      </Toolbar>
    </AppBar>
  );
}
