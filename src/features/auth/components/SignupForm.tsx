"use client";

import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { signupSchema } from "../schemas/auth.schema";
import { useSignup } from "../hooks/useSignup";
import { useAuth } from "../hooks/useAuth";
import { ApiClientError } from "@/lib/api";
import { getFieldErrorMessage } from "@/lib/utils/getFieldErrorMessage";

export function SignupForm() {
  const router = useRouter();
  const auth = useAuth();
  const signupMutation = useSignup();

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      await signupMutation.mutateAsync(value);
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
        {signupMutation.isError && (
          <Alert severity="error">
            {signupMutation.error instanceof ApiClientError
              ? signupMutation.error.message
              : "Something went wrong. Please try again."}
          </Alert>
        )}

        <form.Field name="name" validators={{ onChange: signupSchema.shape.name }}>
          {(field) => (
            <TextField
              label="Name"
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={field.state.meta.errors.length > 0}
              helperText={getFieldErrorMessage(field.state.meta.errors)}
              fullWidth
            />
          )}
        </form.Field>

        <form.Field name="email" validators={{ onChange: signupSchema.shape.email }}>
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

        <form.Field name="password" validators={{ onChange: signupSchema.shape.password }}>
          {(field) => (
            <TextField
              label="Password"
              type="password"
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={field.state.meta.errors.length > 0}
              helperText={getFieldErrorMessage(field.state.meta.errors) ?? "5-10 characters, letters/numbers/symbols only"}
              fullWidth
            />
          )}
        </form.Field>

        <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting] as const}>
          {([canSubmit, isSubmitting]) => (
            <Button type="submit" variant="contained" size="large" disabled={!canSubmit || isSubmitting}>
              {isSubmitting ? "Creating account..." : "Sign up"}
            </Button>
          )}
        </form.Subscribe>
      </Stack>
    </form>
  );
}
