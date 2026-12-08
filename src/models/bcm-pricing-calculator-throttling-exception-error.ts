import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmPricingCalculatorThrottlingExceptionError = {
  message: string;
  /** The service code that exceeded the throttling limit. */
  serviceCode?: string;
  /** The quota code that exceeded the throttling limit. */
  quotaCode?: string;
  /**
   * The service code that exceeded the throttling limit. Retry your request, but if the problem
   * persists, contact Amazon Web Services support.
   */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmPricingCalculatorThrottlingExceptionErrorSchema: Schema<BcmPricingCalculatorThrottlingExceptionError> =
  s.object<BcmPricingCalculatorThrottlingExceptionError>(
    {
      message: s.string(),
      serviceCode: s.optional(s.string()),
      quotaCode: s.optional(s.string()),
      retryAfterSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
