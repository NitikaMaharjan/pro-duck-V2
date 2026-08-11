/**
 * Shared defaults for the app's single QueryClient (created in
 * src/providers/QueryProvider.tsx). This is the one place that decides how
 * fresh server-state is assumed to be before TanStack Query refetches it.
 *
 * Per-query overrides (e.g. a feature that needs shorter staleTime) belong in
 * that feature's hook, not here — this file only sets the app-wide default.
 */
export const queryConfig = {
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
} as const;
