import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmPricingCalculatorInternalServerExceptionError = {
  message: string;
  /**
   * An internal error has occurred. Retry your request, but if the problem persists, contact Amazon
   * Web Services support.
   */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmPricingCalculatorInternalServerExceptionErrorSchema: Schema<BcmPricingCalculatorInternalServerExceptionError> =
  s.object<BcmPricingCalculatorInternalServerExceptionError>(
    {
      message: s.string(),
      retryAfterSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
