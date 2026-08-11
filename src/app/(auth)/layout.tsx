import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";

// Pure markup, no hooks — stays a Server Component, same as the root layout.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "background.default",
        p: 2,
      }}
    >
      <Paper elevation={2} sx={{ width: "100%", maxWidth: 420, p: 4, borderRadius: 3 }}>
        {children}
      </Paper>
    </Box>
  );
}
