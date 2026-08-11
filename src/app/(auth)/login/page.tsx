import type { Metadata } from "next";
import Link from "next/link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LoginForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Log in — Produck",
};

export default function LoginPage() {
  return (
    <Stack spacing={3}>
      <Typography variant="h5" component="h1">
        Log in
      </Typography>

      <LoginForm />

      <Typography variant="body2" color="text.secondary">
        Don&apos;t have an account? <Link href="/register">Sign up</Link>
      </Typography>
    </Stack>
  );
}
