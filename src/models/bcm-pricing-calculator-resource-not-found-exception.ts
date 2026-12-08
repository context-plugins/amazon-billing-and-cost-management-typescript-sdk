import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmPricingCalculatorResourceNotFoundException = {
  message: string;
  /** The identifier of the resource that was not found. */
  resourceId: string;
  /** The type of the resource that was not found. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmPricingCalculatorResourceNotFoundExceptionSchema: Schema<BcmPricingCalculatorResourceNotFoundException> =
  s.object<BcmPricingCalculatorResourceNotFoundException>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
