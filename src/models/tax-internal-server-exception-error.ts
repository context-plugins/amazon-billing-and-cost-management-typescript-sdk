import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxInternalServerExceptionError = {
  message: string;
  /** 500 */
  errorCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxInternalServerExceptionErrorSchema: Schema<TaxInternalServerExceptionError> =
  s.object<TaxInternalServerExceptionError>(
    {
      message: s.string(),
      errorCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
