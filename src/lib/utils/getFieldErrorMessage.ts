export function getFieldErrorMessage(errors: unknown[]): string | undefined {
  if (errors.length === 0) {
    return undefined;
  }

  const [firstError] = errors;

  if (typeof firstError === "object" && firstError !== null && "message" in firstError) {
    return String((firstError as { message: unknown }).message);
  }

  return String(firstError);
}
