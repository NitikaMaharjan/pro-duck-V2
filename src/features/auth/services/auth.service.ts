import { apiClient } from "@/lib/api";
import { userSchema, type LoginInput, type RegisterInput, type User } from "../schemas/auth.schema";

/**
 * Plain async functions that call `apiClient`, then validate the response
 * through the matching Zod schema before returning — the same
 * "fetch, then parse" shape as every other feature service in this app.
 *
 * `login`/`register`/`logout` return `Promise<void>`: the backend sets/clears
 * the session cookie itself (see server/controllers/auth.controller.ts), so
 * there's no token in the response body for these to parse or hand back —
 * see README "Authentication Architecture".
 */
export async function login(input: LoginInput): Promise<void> {
  await apiClient.post("/auth/login", input);
}

export async function register(input: RegisterInput): Promise<void> {
  await apiClient.post("/auth/signup", input);
}

export async function logout(): Promise<void> {
  await apiClient.post("/auth/logout");
}

export async function fetchCurrentUser(): Promise<User> {
  const data = await apiClient.get<{ user: unknown }>("/auth/fetchuserdetails");
  return userSchema.parse(data.user);
}
