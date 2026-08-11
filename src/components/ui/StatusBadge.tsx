import Chip from "@mui/material/Chip";

export type Status = "idle" | "loading" | "success" | "error";

const STATUS_LABEL: Record<Status, string> = {
  idle: "Idle",
  loading: "Loading",
  success: "Success",
  error: "Error",
};

const STATUS_COLOR: Record<Status, "default" | "info" | "success" | "error"> = {
  idle: "default",
  loading: "info",
  success: "success",
  error: "error",
};

interface StatusBadgeProps {
  status: Status;
}

/**
 * UI primitive: pure presentation, no domain knowledge, no data fetching.
 * Takes props in, renders pixels out — reusable by any feature. Contrast
 * with components/shared (app-aware) and a feature's own components/ folder
 * (domain-owned, e.g. features/example/components).
 */
export function StatusBadge({ status }: StatusBadgeProps) {
  return <Chip size="small" label={STATUS_LABEL[status]} color={STATUS_COLOR[status]} />;
}
