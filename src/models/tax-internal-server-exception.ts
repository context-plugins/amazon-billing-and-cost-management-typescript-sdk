import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxInternalServerException = {
  message: string;
  /** 500 */
  errorCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxInternalServerExceptionSchema: Schema<TaxInternalServerException> =
  s.object<TaxInternalServerException>(
    {
      message: s.string(),
      errorCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
