/**
 * Cross-feature utility: any feature displaying a timestamp from the API
 * (created dates, due dates, etc.) can reuse this instead of re-implementing
 * date formatting per feature. If a helper is only ever used by one feature,
 * it belongs in that feature's own files instead of here.
 */
export function formatDate(value: string | Date): string {
  const date = typeof value === "string" ? new Date(value) : value;

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(date);
}
