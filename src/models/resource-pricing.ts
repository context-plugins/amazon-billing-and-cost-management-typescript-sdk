import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { estimatedDiscountsSchema, type EstimatedDiscounts } from "./estimated-discounts.js";

export type ResourcePricing = {
  /**
   * The savings estimate using Amazon Web Services public pricing without incorporating any
   * discounts.
   */
  estimatedCostBeforeDiscounts?: number;
  /** The estimated net unused amortized commitment for the recommendation. */
  estimatedNetUnusedAmortizedCommitments?: number;
  estimatedDiscounts?: EstimatedDiscounts;
  /**
   * The savings estimate incorporating all discounts with Amazon Web Services, such as Reserved
   * Instances and Savings Plans.
   */
  estimatedCostAfterDiscounts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcePricingSchema: Schema<ResourcePricing> = s.object<ResourcePricing>(
  {
    estimatedCostBeforeDiscounts: s.optional(s.float64()),
    estimatedNetUnusedAmortizedCommitments: s.optional(s.float64()),
    estimatedDiscounts: s.optional(s.lazy(() => estimatedDiscountsSchema)),
    estimatedCostAfterDiscounts: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
