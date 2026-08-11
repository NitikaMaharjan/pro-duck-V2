import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PageContainer } from "@/components/layout/PageContainer";
import { EditNoteSection } from "./EditNoteSection";

export const metadata: Metadata = {
  title: "Edit note — Produck",
};

interface EditNotePageProps {
  params: Promise<{ id: string }>;
}

// Server Component shell — `params` is a Promise in this Next.js version and
// must be awaited (same pattern as the former app/example/[id]/page.tsx).
export default async function EditNotePage({ params }: EditNotePageProps) {
  const { id } = await params;

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Typography variant="h4" component="h1">
          Edit note
        </Typography>
        <EditNoteSection id={id} />
      </Stack>
    </PageContainer>
  );
}
