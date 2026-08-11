"use client";

import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { ApiClientError } from "@/lib/api";
import { useNote, EditNoteForm } from "@/features/notes";

interface EditNoteSectionProps {
  id: string;
}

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
    
    throw noteQuery.error;
  }

  return <EditNoteForm note={noteQuery.data} />;
}
