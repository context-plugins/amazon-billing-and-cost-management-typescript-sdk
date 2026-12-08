import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pricingPlanTierSchema, type PricingPlanTier } from "./pricing-plan-tier.js";

export type PricingPlan = {
  /** The unique identifier for the pricing plan. */
  pricingPlanId?: string;
  /** The name of the pricing plan. */
  name?: string;
  /** A description of the pricing plan. */
  description?: string;
  /** The start date of the pricing plan. */
  startDate?: string;
  /** The end date of the pricing plan. */
  endDate?: string;
  /** The discount percentage applied by this pricing plan. */
  planDiscountPercent?: string;
  /** Whether the discount applies to the minimum Support charge. */
  discountAppliesToMinimumCharge?: boolean;
  /** The minimum Support charge amount for this pricing plan. */
  minimumCharge?: string;
  /** Whether the pricing plan uses tiered pricing. */
  tiered?: string;
  /** The pricing tiers within this plan. */
  tiers: PricingPlanTier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pricingPlanSchema: Schema<PricingPlan> = s.object<PricingPlan>(
  {
    pricingPlanId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    startDate: s.optional(s.string()),
    endDate: s.optional(s.string()),
    planDiscountPercent: s.optional(s.string()),
    discountAppliesToMinimumCharge: s.optional(s.boolean()),
    minimumCharge: s.optional(s.string()),
    tiered: s.optional(s.string()),
    tiers: s.array(s.lazy(() => pricingPlanTierSchema)),
  },
  { additionalProperties: s.json() },
);
