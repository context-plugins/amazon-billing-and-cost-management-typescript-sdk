import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PricingPlanTier = {
  /** The minimum spend threshold for this tier. */
  tierMinimum: string;
  /** The maximum spend threshold for this tier. */
  tierMaximum?: string;
  /** The base charge for this tier. */
  baseCharge: string;
  /** The additional percentage applied to aggregate charges in this tier. */
  additionalPercentageOfAggregateCharges: string;
  /** The adjustment applied to aggregate charges. */
  aggregateChargesAdjustment: string;
  /** Whether the tier charges are calculated incrementally. */
  incremental: boolean;
  /** The increment amount for incremental tier calculations. */
  increment?: string;
  /** The charge per increment. */
  incrementCharge?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pricingPlanTierSchema: Schema<PricingPlanTier> = s.object<PricingPlanTier>(
  {
    tierMinimum: s.string(),
    tierMaximum: s.optional(s.string()),
    baseCharge: s.string(),
    additionalPercentageOfAggregateCharges: s.string(),
    aggregateChargesAdjustment: s.string(),
    incremental: s.boolean(),
    increment: s.optional(s.string()),
    incrementCharge: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
