import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxConflictExceptionError = {
  message: string;
  /** 409 */
  errorCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxConflictExceptionErrorSchema: Schema<TaxConflictExceptionError> =
  s.object<TaxConflictExceptionError>(
    {
      message: s.string(),
      errorCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
