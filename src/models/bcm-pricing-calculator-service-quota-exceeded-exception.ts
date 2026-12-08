import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmPricingCalculatorServiceQuotaExceededException = {
  message: string;
  /** The identifier of the resource that exceeded quota. */
  resourceId: string;
  /** The type of the resource that exceeded quota. */
  resourceType: string;
  /** The service code that exceeded quota. */
  serviceCode?: string;
  /** The quota code that was exceeded. */
  quotaCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmPricingCalculatorServiceQuotaExceededExceptionSchema: Schema<BcmPricingCalculatorServiceQuotaExceededException> =
  s.object<BcmPricingCalculatorServiceQuotaExceededException>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      serviceCode: s.optional(s.string()),
      quotaCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
