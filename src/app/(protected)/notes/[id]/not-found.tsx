import Link from "next/link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

// Scoped to /notes/[id] — Next.js renders this instead of the root not-found
// when `notFound()` is called from within this segment.
export default function NoteNotFound() {
  return (
    <Stack spacing={2} sx={{ py: 6, alignItems: "center", textAlign: "center" }}>
      <Typography variant="h6">Note not found</Typography>
      <Button component={Link} href="/notes" variant="outlined">
        Back to notes
      </Button>
    </Stack>
  );
}
