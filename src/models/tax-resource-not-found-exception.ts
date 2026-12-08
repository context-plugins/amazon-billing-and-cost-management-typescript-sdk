import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxResourceNotFoundException = {
  message: string;
  /** 404 */
  errorCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxResourceNotFoundExceptionSchema: Schema<TaxResourceNotFoundException> =
  s.object<TaxResourceNotFoundException>(
    {
      message: s.string(),
      errorCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
