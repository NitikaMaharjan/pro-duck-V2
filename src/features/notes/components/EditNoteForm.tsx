"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { updateNoteFormSchema } from "../schemas/note.schema";
import { useUpdateNote } from "../hooks/useUpdateNote";
import { ApiClientError } from "@/lib/api";
import { getFieldErrorMessage } from "@/lib/utils/getFieldErrorMessage";
import type { Note } from "../schemas/note.schema";

interface EditNoteFormProps {
  note: Note;
}

/** Same shape as CreateNoteForm, just pre-filled and calling useUpdateNote instead. */
export function EditNoteForm({ note }: EditNoteFormProps) {
  const router = useRouter();
  const updateNote = useUpdateNote(note._id);

  const form = useForm({
    defaultValues: {
      title: note.title,
      description: note.description ?? "",
      tag: note.tag,
    },
    onSubmit: async ({ value }) => {
      await updateNote.mutateAsync({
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
        {updateNote.isError && (
          <Alert severity="error">
            {updateNote.error instanceof ApiClientError ? updateNote.error.message : "Could not update the note."}
          </Alert>
        )}

        <form.Field name="title" validators={{ onChange: updateNoteFormSchema.shape.title }}>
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

        <form.Field name="description" validators={{ onChange: updateNoteFormSchema.shape.description.unwrap() }}>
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

        <form.Field name="tag" validators={{ onChange: updateNoteFormSchema.shape.tag.unwrap() }}>
          {(field) => (
            <TextField
              label="Tag"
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
                {isSubmitting ? "Saving..." : "Save changes"}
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
