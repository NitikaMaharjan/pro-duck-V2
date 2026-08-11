import "server-only";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { ApiError } from "./ApiError";

interface MongoDuplicateKeyError extends Error {
  code: number;
}

const isDuplicateKeyError = (error: unknown): error is MongoDuplicateKeyError =>
  typeof error === "object" && error !== null && (error as { code?: number }).code === 11000;

export function handleApiError(err: unknown): NextResponse {
  if (err instanceof ApiError) {
    return NextResponse.json(
      {
        success: false,
        error: {
          message: err.message,
          code: err.code,
          ...(err.details ? { details: err.details } : {}),
        },
      },
      { status: err.statusCode }
    );
  }

  if (err instanceof mongoose.Error.CastError) {
    return NextResponse.json(
      { success: false, error: { message: "Invalid ID format.", code: "INVALID_ID" } },
      { status: 400 }
    );
  }

  if (err instanceof mongoose.Error.ValidationError) {
    return NextResponse.json(
      { success: false, error: { message: err.message, code: "VALIDATION_ERROR" } },
      { status: 400 }
    );
  }

  if (isDuplicateKeyError(err)) {
    return NextResponse.json(
      {
        success: false,
        error: { message: "A record with this value already exists.", code: "DUPLICATE_KEY" },
      },
      { status: 409 }
    );
  }

  if (err instanceof SyntaxError) {
    return NextResponse.json(
      { success: false, error: { message: "Malformed JSON in request body.", code: "MALFORMED_JSON" } },
      { status: 400 }
    );
  }

  console.error(err);
  const isProduction = process.env.NODE_ENV === "production";
  const message = isProduction || !(err instanceof Error) ? "Internal Server Error" : err.message;

  return NextResponse.json({ success: false, error: { message, code: "INTERNAL_ERROR" } }, { status: 500 });
}
