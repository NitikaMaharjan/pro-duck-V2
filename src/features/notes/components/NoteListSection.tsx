"use client";

import Link from "next/link";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import AddIcon from "@mui/icons-material/Add";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { useNotes } from "../hooks/useNotes";
import { NoteCard } from "./NoteCard";

export function NoteListSection() {
  const notesQuery = useNotes();

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <StatusBadge
          status={notesQuery.isPending ? "loading" : notesQuery.isError ? "error" : "success"}
        />
        <Button component={Link} href="/notes/new" variant="contained" startIcon={<AddIcon />}>
          New note
        </Button>
      </Stack>

      {notesQuery.isError && <Alert severity="error">Couldn&apos;t load your notes. Please try again.</Alert>}

      {notesQuery.data && notesQuery.data.length === 0 && (
        <EmptyState
          title="No notes yet"
          description="Create your first note to get started."
          action={
            <Button component={Link} href="/notes/new" variant="outlined">
              New note
            </Button>
          }
        />
      )}

      {notesQuery.data && notesQuery.data.length > 0 && (
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          }}
        >
          {notesQuery.data.map((note) => (
            <NoteCard key={note._id} note={note} />
          ))}
        </Box>
      )}
    </Stack>
  );
}
