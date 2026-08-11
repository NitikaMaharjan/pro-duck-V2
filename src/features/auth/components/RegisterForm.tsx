"use client";

import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { registerSchema } from "../schemas/auth.schema";
import { useRegister } from "../hooks/useRegister";
import { useAuth } from "../hooks/useAuth";
import { ApiClientError } from "@/lib/api";
import { getFieldErrorMessage } from "@/lib/utils/getFieldErrorMessage";

/** Same shape as LoginForm — compare the two side by side. */
export function RegisterForm() {
  const router = useRouter();
  const auth = useAuth();
  const registerMutation = useRegister();

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      await registerMutation.mutateAsync(value);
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
        {registerMutation.isError && (
          <Alert severity="error">
            {registerMutation.error instanceof ApiClientError
              ? registerMutation.error.message
              : "Something went wrong. Please try again."}
          </Alert>
        )}

        <form.Field name="name" validators={{ onChange: registerSchema.shape.name }}>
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

        <form.Field name="email" validators={{ onChange: registerSchema.shape.email }}>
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

        <form.Field name="password" validators={{ onChange: registerSchema.shape.password }}>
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
