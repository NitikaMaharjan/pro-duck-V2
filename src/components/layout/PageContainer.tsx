import Box from "@mui/material/Box";
import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
}

/**
 * Layout primitive: controls page-level structure (max width, padding) so
 * every route shares the same content rhythm without repeating sx props.
 * Belongs in components/layout because it's about page structure, not a
 * standalone UI element and not owned by any one feature.
 */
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
