import "server-only";
import mongoose from "mongoose";
import { serverEnv } from "@/config/env.server";

declare global {
  var __produckMongooseConnection: Promise<typeof mongoose> | undefined;
}

export function connectDB(): Promise<typeof mongoose> {
  if (!global.__produckMongooseConnection) {
    global.__produckMongooseConnection = mongoose.connect(serverEnv.MONGODB_URI);
  }

  return global.__produckMongooseConnection;
}
