import { z } from "zod";

/**
 * Mirrors produck-backend's express-validator rules exactly (see
 * server/controllers/auth.controller.ts's `signupValidators`/`loginValidators`).
 * Validating client-side gives instant feedback, but the backend re-checks
 * everything and remains authoritative — this schema is a UX convenience,
 * not a replacement for that check.
 */
export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(25, "Name cannot be more than 25 characters")
    .regex(/^[A-Za-z]+(?: [A-Za-z]+)*$/, "Name can contain only letters and single spaces"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email"),
  password: z
    .string()
    .min(5, "Password must be at least 5 characters")
    .max(10, "Password cannot be more than 10 characters")
    .regex(
      /^[A-Za-z0-9!@#$%^&*()_+\-={};':"|,.<>/?]+$/,
      "Password can only contain letters, numbers, and special characters"
    ),
});

export const loginSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

// What the API actually returns — the trust boundary each service parses
// the raw response through before anything else sees it. There's no schema
// for the login/register response itself: the JWT now travels as an
// HttpOnly cookie the backend sets directly, never as JSON the client
// parses (see README "Authentication Architecture").
export const userSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string(),
  date: z.string(),
});

export type User = z.infer<typeof userSchema>;
