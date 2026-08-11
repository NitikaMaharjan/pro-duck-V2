"use client";

import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { ApiClientError } from "@/lib/api";
import { useNote, EditNoteForm } from "@/features/notes";

interface EditNoteSectionProps {
  id: string;
}

/**
 * This client component does the actual note fetch — not because the
 * server can't (the session cookie is server-readable), but for
 * consistency with the rest of the notes feature, which is entirely
 * TanStack-Query/client-driven and out of scope for the auth migration that
 * introduced cookies. Same split as the former
 * app/example/[id]/ExampleDetailSection.tsx.
 */
export function EditNoteSection({ id }: EditNoteSectionProps) {
  const noteQuery = useNote(id);

  if (noteQuery.isPending) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (noteQuery.isError) {
    if (noteQuery.error instanceof ApiClientError && noteQuery.error.status === 404) {
      notFound();
    }

    // Anything else (403, network, 500) bubbles up to error.tsx.
    throw noteQuery.error;
  }

  return <EditNoteForm note={noteQuery.data} />;
}
