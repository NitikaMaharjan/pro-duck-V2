"use client";

import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { loginSchema } from "../schemas/auth.schema";
import { useLogin } from "../hooks/useLogin";
import { useAuth } from "../hooks/useAuth";
import { ApiClientError } from "@/lib/api";
import { getFieldErrorMessage } from "@/lib/utils/getFieldErrorMessage";

/**
 * useForm is created right here, not behind a generic wrapper, so the whole
 * mechanic is visible in one place: default values → fields → Zod
 * validation on each field → handleSubmit → the login mutation → AuthProvider.
 */
export function LoginForm() {
  const router = useRouter();
  const auth = useAuth();
  const loginMutation = useLogin();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      await loginMutation.mutateAsync(value);
      auth.login();
      router.push("/notes");
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <Stack spacing={2}>
        {/* API/server error — separate from the field-level Zod errors below */}
        {loginMutation.isError && (
          <Alert severity="error">
            {loginMutation.error instanceof ApiClientError
              ? loginMutation.error.message
              : "Something went wrong. Please try again."}
          </Alert>
        )}

        <form.Field name="email" validators={{ onChange: loginSchema.shape.email }}>
          {(field) => (
            <TextField
              label="Email"
              type="email"
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={field.state.meta.errors.length > 0}
              helperText={getFieldErrorMessage(field.state.meta.errors)}
              fullWidth
            />
          )}
        </form.Field>

        <form.Field name="password" validators={{ onChange: loginSchema.shape.password }}>
          {(field) => (
            <TextField
              label="Password"
              type="password"
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={field.state.meta.errors.length > 0}
              helperText={getFieldErrorMessage(field.state.meta.errors)}
              fullWidth
            />
          )}
        </form.Field>

        <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting] as const}>
          {([canSubmit, isSubmitting]) => (
            <Button type="submit" variant="contained" size="large" disabled={!canSubmit || isSubmitting}>
              {isSubmitting ? "Logging in..." : "Log in"}
            </Button>
          )}
        </form.Subscribe>
      </Stack>
    </form>
  );
}
