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

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Chip size="small" label={STATUS_LABEL[status]} color={STATUS_COLOR[status]} />;
}
