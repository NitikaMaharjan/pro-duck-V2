import { apiClient } from "@/lib/api";
import { userSchema, type LoginInput, type RegisterInput, type User } from "../schemas/auth.schema";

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
