import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** 400 */
export const ErrorCodeMalformedToken = {
  MalformedToken: "MalformedToken",
  ExpiredToken: "ExpiredToken",
  InvalidToken: "InvalidToken",
  FieldValidationFailed: "FieldValidationFailed",
  MissingInput: "MissingInput",
  NonIndiaCustomerCanNotSetPan: "NonIndiaCustomerCanNotSetPAN",
  GstExistenceBlockSetPan: "GSTExistenceBlockSetPAN",
} as const;
export type ErrorCodeMalformedToken =
  | (typeof ErrorCodeMalformedToken)[keyof typeof ErrorCodeMalformedToken]
  | (string & {});

export const errorCodeMalformedTokenSchema: EnumSchema<ErrorCodeMalformedToken> =
  s.enumOf<ErrorCodeMalformedToken>(ErrorCodeMalformedToken);
