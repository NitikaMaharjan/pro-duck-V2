"use client";

import Link from "next/link";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { useAuth } from "@/features/auth";

// Page-specific composition, colocated with page.tsx rather than living in
// a feature folder — it doesn't own any domain logic of its own, it just
// reads useAuth() to decide which links to show.
export function HomeActions() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <CircularProgress size={24} />;
  }

  if (isAuthenticated) {
    return (
      <Button component={Link} href="/notes" variant="contained" size="large">
        Go to your notes
      </Button>
    );
  }

  return (
    <Stack direction="row" spacing={2}>
      <Button component={Link} href="/login" variant="contained" size="large">
        Log in
      </Button>
      <Button component={Link} href="/register" variant="outlined" size="large">
        Sign up
      </Button>
    </Stack>
  );
}
