import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code associated with the error. */
export const ErrorCodeVariantJgylws = {
  BadRequest: "BAD_REQUEST",
  NotFound: "NOT_FOUND",
  Conflict: "CONFLICT",
  InternalServerError: "INTERNAL_SERVER_ERROR",
} as const;
export type ErrorCodeVariantJgylws =
  | (typeof ErrorCodeVariantJgylws)[keyof typeof ErrorCodeVariantJgylws]
  | (string & {});

export const errorCodeVariantJgylwsSchema: EnumSchema<ErrorCodeVariantJgylws> =
  s.enumOf<ErrorCodeVariantJgylws>(ErrorCodeVariantJgylws);
