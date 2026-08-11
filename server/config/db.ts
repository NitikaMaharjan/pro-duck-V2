import "server-only";
import mongoose from "mongoose";
import { serverEnv } from "@/config/env.server";

/**
 * produck-backend connected once, before `app.listen`. Next.js has no
 * equivalent single startup hook (especially in dev, where modules can
 * re-evaluate on hot reload), so instead we cache the connection promise on
 * `globalThis` and reuse it — the standard Next.js + Mongoose pattern. Every
 * request handler calls `connectDB()` first; after the first call this is a
 * no-op await on the already-resolved promise.
 */
declare global {
  var __produckMongooseConnection: Promise<typeof mongoose> | undefined;
}

export function connectDB(): Promise<typeof mongoose> {
  if (!global.__produckMongooseConnection) {
    global.__produckMongooseConnection = mongoose.connect(serverEnv.MONGODB_URI);
  }

  return global.__produckMongooseConnection;
}
