import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PageContainer } from "@/components/layout/PageContainer";
import { NoteListSection } from "@/features/notes";

export const metadata: Metadata = {
  title: "Your notes — Produck",
};

// Server Component shell: static heading + delegates data fetching/interactivity
// to the client NoteListSection, same split as app/(auth) pages and the
// former app/example/page.tsx.
export default function NotesPage() {
  return (
    <PageContainer>
      <Stack spacing={3}>
        <Typography variant="h4" component="h1">
          Your notes
        </Typography>
        <NoteListSection />
      </Stack>
    </PageContainer>
  );
}
