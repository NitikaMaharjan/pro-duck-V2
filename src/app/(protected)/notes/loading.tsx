import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";

// Next's automatic Suspense fallback while this route segment loads.
export default function Loading() {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
      <CircularProgress />
    </Box>
  );
}
