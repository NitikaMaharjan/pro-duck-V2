/**
 * TanStack Form field errors are typed as `unknown[]` because they can come
 * from any validator. When the validator is a Zod schema (Standard Schema),
 * each entry is an issue object with a `.message`. Every form field in this
 * app renders its error the same way, so this one small helper is shared
 * instead of repeating the same `unknown` narrowing in every form.
 */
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
