import type { Metadata } from "next";
import Link from "next/link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { RegisterForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Sign up — Produck",
};

export default function RegisterPage() {
  return (
    <Stack spacing={3}>
      <Typography variant="h5" component="h1">
        Create your account
      </Typography>

      <RegisterForm />

      <Typography variant="body2" color="text.secondary">
        Already have an account? <Link href="/login">Log in</Link>
      </Typography>
    </Stack>
  );
}
