import "server-only";
import { NextRequest } from "next/server";
import { body, validationResult, type ValidationChain } from "express-validator";
import { connectDB } from "../config/db";
import * as authService from "../services/auth.service";
import { requireAuth, setSessionCookie, clearSessionCookie } from "../auth/session";
import { ApiError } from "../utils/ApiError";
import { sendSuccess } from "../utils/apiResponse";

// Same express-validator rules as produck-backend's auth.routes.ts. Chains
// normally run as Express middleware against the real request; here they're
// run directly against a `{ body }` object (all express-validator needs —
// it never required an actual Express app) inside `runValidations` below.
const signupValidators: ValidationChain[] = [
  body("name")
    .exists()
    .withMessage("Name must not be empty")
    .isLength({ min: 3, max: 25 })
    .withMessage("Name must be atleast 3 and cannot be more than 25 characters")
    .matches(/^[A-Za-z]+(?: [A-Za-z]+)*$/)
    .withMessage("Name can contain only letters and single consecutive space"),

  body("email").exists().withMessage("Email must not be empty").isEmail().withMessage("Enter a valid email").normalizeEmail(),

  body("password")
    .exists()
    .withMessage("Password must not be empty")
    .isLength({ min: 5, max: 10 })
    .withMessage("Password must be atleast 5 and cannot be more than 10 characters")
    .matches(/^[A-Za-z0-9!@#$%^&*()_+\-={};':"|,.<>/?]+$/)
    .withMessage("Password can only contain letters, numbers, and special characters"),
];

const loginValidators: ValidationChain[] = [
  body("email").exists().withMessage("Email must not be empty").isEmail().withMessage("Enter a valid email").normalizeEmail(),
  body("password").exists().withMessage("Password must not be empty"),
];

async function runValidations(chains: ValidationChain[], body: unknown): Promise<void> {
  const req = { body };
  await Promise.all(chains.map((chain) => chain.run(req)));

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation failed.", "VALIDATION_ERROR", errors.array());
  }
}

export async function signup(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  await runValidations(signupValidators, body);
  const authtoken = await authService.signup(body);

  // The JWT goes into an HttpOnly cookie, never into the response body —
  // client-side JS (including this app's own) has no way to read it.
  const res = sendSuccess(null);
  setSessionCookie(res, authtoken);
  return res;
}

export async function login(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  await runValidations(loginValidators, body);
  const authtoken = await authService.login(body);

  const res = sendSuccess(null);
  setSessionCookie(res, authtoken);
  return res;
}

export async function logout() {
  // No auth check needed — clearing a cookie that may or may not exist is
  // always safe, and requiring a valid session just to log out adds no
  // security value.
  const res = sendSuccess(null);
  clearSessionCookie(res);
  return res;
}

export async function fetchUserDetails(req: NextRequest) {
  await connectDB();
  const authUser = requireAuth(req);
  const user = await authService.getUserById(authUser.id);
  return sendSuccess({ user });
}
