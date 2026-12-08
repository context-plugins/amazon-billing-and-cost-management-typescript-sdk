import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxConflictException = {
  message: string;
  /** 409 */
  errorCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxConflictExceptionSchema: Schema<TaxConflictException> = s.object<TaxConflictException>(
  {
    message: s.string(),
    errorCode: s.string(),
  },
  { additionalProperties: s.json() },
);
