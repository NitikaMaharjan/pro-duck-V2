/**
 * Global, domain-agnostic utility types. A type shaped by an API response
 * belongs next to its Zod schema instead (inferred via z.infer — see
 * src/features/example/schemas/example.schema.ts), since that keeps the type
 * and its runtime validation from drifting apart.
 */

/** A value that may legitimately be absent, as opposed to `undefined` (not yet loaded). */
export type Nullable<T> = T | null;

/** Common MongoDB-backed entity shape: any T plus its persisted id. */
export type WithId<T> = T & { id: string };
