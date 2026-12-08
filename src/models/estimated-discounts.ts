import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EstimatedDiscounts = {
  /** Estimated Savings Plans discounts. */
  savingsPlansDiscount?: number;
  /** Estimated reserved instance discounts. */
  reservedInstancesDiscount?: number;
  /**
   * Estimated other discounts include all discounts that are not itemized. Itemized discounts
   * include reservedInstanceDiscount and savingsPlansDiscount.
   */
  otherDiscount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const estimatedDiscountsSchema: Schema<EstimatedDiscounts> = s.object<EstimatedDiscounts>(
  {
    savingsPlansDiscount: s.optional(s.float64()),
    reservedInstancesDiscount: s.optional(s.float64()),
    otherDiscount: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
