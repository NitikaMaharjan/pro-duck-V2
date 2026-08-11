import "server-only";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { serverEnv } from "@/config/env.server";
import User, { type UserDocument } from "../models/user.model";
import { ApiError } from "../utils/ApiError";

export interface SignupInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

const signToken = (userId: string): string => jwt.sign({ user: { id: userId } }, serverEnv.JWT_SECRET);

export const signup = async (input: SignupInput): Promise<string> => {
  const existingUser = await User.findOne({ email: input.email });

  if (existingUser) {
    throw new ApiError(409, "Email already exists.", "EMAIL_EXISTS");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(input.password, salt);

  const user = await User.create({
    name: input.name,
    email: input.email,
    password: hashedPassword,
  });

  return signToken(user.id);
};

export const login = async (input: LoginInput): Promise<string> => {
  const user = await User.findOne({ email: input.email });

  if (!user) {
    throw new ApiError(404, "Enter valid credentials.", "INVALID_CREDENTIALS");
  }

  const passwordMatched = await bcrypt.compare(input.password, user.password);

  if (!passwordMatched) {
    throw new ApiError(401, "Enter valid credentials.", "INVALID_CREDENTIALS");
  }

  return signToken(user.id);
};

export const getUserById = async (userId: string): Promise<UserDocument> => {
  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw new ApiError(404, "User not found.", "USER_NOT_FOUND");
  }

  return user;
};
