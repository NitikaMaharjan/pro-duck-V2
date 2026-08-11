"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { useAuth } from "@/features/auth";
import { AppHeader } from "@/components/layout/AppHeader";

/**
 * The JWT lives in an HttpOnly cookie now, so it's technically readable
 * server-side — but this guard stays a client-side check on purpose (see
 * README "Authentication Architecture" for the Server Component alternative
 * and why this app doesn't use it). Either way, **this is UX, not the
 * security boundary**: the real protection is `requireAuth()` inside every
 * protected API controller, which runs regardless of what this layout does.
 * This route group (`(protected)`, which doesn't appear in the URL) wraps
 * every page under it with the check instead of repeating it per page.
 */
export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <AppHeader />
      {children}
    </>
  );
}
