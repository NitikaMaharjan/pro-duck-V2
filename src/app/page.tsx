import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { HomeActions } from "./HomeActions";

// Server Component: static markup only. HomeActions (client) is the only
// part that needs to know whether the visitor is signed in.
export default function Home() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "background.default",
      }}
    >
      <Paper elevation={3} sx={{ width: "100%", maxWidth: 480, p: 5, borderRadius: 3, textAlign: "center" }}>
        <Stack spacing={3} sx={{ alignItems: "center" }}>
          <Typography variant="h2" color="primary">
            Produck
          </Typography>
          <Typography color="text.secondary">A simple place to keep your notes.</Typography>
          <HomeActions />
        </Stack>
      </Paper>
    </Box>
  );
}
