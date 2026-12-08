import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code associated with the failed operation. */
export const ErrorCode = {
  Conflict: "CONFLICT",
  InternalServerError: "INTERNAL_SERVER_ERROR",
  InvalidAccount: "INVALID_ACCOUNT",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
