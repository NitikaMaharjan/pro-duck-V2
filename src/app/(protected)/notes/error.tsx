"use client";

import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";

// error.tsx boundaries must be Client Components — this is how Next.js
// catches render-time errors within this route segment.
export default function NotesError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <Stack spacing={2} sx={{ py: 6, alignItems: "center", textAlign: "center" }}>
      <Alert severity="error">{error.message || "Something went wrong."}</Alert>
      <Button variant="outlined" onClick={() => reset()}>
        Try again
      </Button>
    </Stack>
  );
}
