import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourcePricingSchema, type ResourcePricing } from "./resource-pricing.js";
import { usageSchema, type Usage } from "./usage.js";

export type ResourceCostCalculation = {
  /** Usage details of the resource recommendation. */
  usages?: Usage[];
  pricing?: ResourcePricing;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceCostCalculationSchema: Schema<ResourceCostCalculation> =
  s.object<ResourceCostCalculation>(
    {
      usages: s.optional(s.array(s.lazy(() => usageSchema))),
      pricing: s.optional(s.lazy(() => resourcePricingSchema)),
    },
    { additionalProperties: s.json() },
  );
