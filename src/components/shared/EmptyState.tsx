import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

/**
 * Shared component: knows an app-wide convention ("how we show an empty
 * list") but no specific domain. Any feature's empty list/table/search
 * result can reuse this. If it referenced Notes/todos/etc. directly, it
 * would belong in that feature instead.
 */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Stack spacing={1} sx={{ py: 6, alignItems: "center", textAlign: "center" }}>
      <Typography variant="h6">{title}</Typography>
      {description && (
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      )}
      {action}
    </Stack>
  );
}
