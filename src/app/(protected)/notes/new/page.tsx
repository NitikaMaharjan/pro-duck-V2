import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PageContainer } from "@/components/layout/PageContainer";
import { CreateNoteForm } from "@/features/notes";

export const metadata: Metadata = {
  title: "New note — Produck",
};

export default function NewNotePage() {
  return (
    <PageContainer>
      <Stack spacing={3}>
        <Typography variant="h4" component="h1">
          New note
        </Typography>
        <CreateNoteForm />
      </Stack>
    </PageContainer>
  );
}
