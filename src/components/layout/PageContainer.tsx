import Box from "@mui/material/Box";
import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
}

export function PageContainer({ children }: PageContainerProps) {
  return (
    <Box
      component="main"
      sx={{
        maxWidth: 960,
        mx: "auto",
        px: { xs: 2, sm: 4 },
        py: 4,
      }}
    >
      {children}
    </Box>
  );
}
