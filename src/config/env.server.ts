import "server-only";
import { z } from "zod";

/**
 * Server-only environment variables (no `NEXT_PUBLIC_` prefix) never reach the
 * browser bundle. The `server-only` import above turns an accidental import of
 * this file from client code into a build error, so the boundary is enforced
 * by the toolchain rather than by convention alone.
 *
 * These are the same two variables produck-backend required (MONGODB_URI,
 * JWT_SECRET) — PORT and CLIENT_URL are gone because Next.js owns the dev
 * server's port and there is no separate origin to allow-list anymore (see
 * README "Environment variables").
 */
const serverEnvSchema = z.object({
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(1),
});

export const serverEnv = serverEnvSchema.parse({
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
});
