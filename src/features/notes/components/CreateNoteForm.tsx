"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { createNoteFormSchema } from "../schemas/note.schema";
import { useCreateNote } from "../hooks/useCreateNote";
import { ApiClientError } from "@/lib/api";
import { getFieldErrorMessage } from "@/lib/utils/getFieldErrorMessage";

export function CreateNoteForm() {
  const router = useRouter();
  const createNote = useCreateNote();

  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
      tag: "",
    },
    onSubmit: async ({ value }) => {
      // Blank optional fields are sent as `undefined` (omitted), not "", so
      // the backend's own defaults ("General" tag, etc.) still apply.
      await createNote.mutateAsync({
        title: value.title,
        description: value.description.trim() ? value.description : undefined,
        tag: value.tag.trim() ? value.tag : undefined,
      });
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
        {createNote.isError && (
          <Alert severity="error">
            {createNote.error instanceof ApiClientError ? createNote.error.message : "Could not create the note."}
          </Alert>
        )}

        <form.Field name="title" validators={{ onChange: createNoteFormSchema.shape.title }}>
          {(field) => (
            <TextField
              label="Title"
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={field.state.meta.errors.length > 0}
              helperText={getFieldErrorMessage(field.state.meta.errors)}
              fullWidth
              autoFocus
            />
          )}
        </form.Field>

        {/* .unwrap() strips the schema's `.optional()` — the field's value is
            always a string (never undefined, it defaults to ""), so the
            validator's input type has to match that exactly. */}
        <form.Field name="description" validators={{ onChange: createNoteFormSchema.shape.description.unwrap() }}>
          {(field) => (
            <TextField
              label="Description"
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={field.state.meta.errors.length > 0}
              helperText={getFieldErrorMessage(field.state.meta.errors)}
              fullWidth
              multiline
              minRows={4}
            />
          )}
        </form.Field>

        <form.Field name="tag" validators={{ onChange: createNoteFormSchema.shape.tag.unwrap() }}>
          {(field) => (
            <TextField
              label="Tag"
              placeholder="General"
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={field.state.meta.errors.length > 0}
              helperText={getFieldErrorMessage(field.state.meta.errors)}
              fullWidth
            />
          )}
        </form.Field>

        <Stack direction="row" spacing={2}>
          <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting] as const}>
            {([canSubmit, isSubmitting]) => (
              <Button type="submit" variant="contained" disabled={!canSubmit || isSubmitting}>
                {isSubmitting ? "Saving..." : "Create note"}
              </Button>
            )}
          </form.Subscribe>
          <Button component={Link} href="/notes">
            Cancel
          </Button>
        </Stack>
      </Stack>
    </form>
  );
}
