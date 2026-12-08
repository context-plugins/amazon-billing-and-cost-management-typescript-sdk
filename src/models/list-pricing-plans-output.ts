import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pricingPlanListElementSchema, type PricingPlanListElement } from "./pricing-plan-list-element.js";

export type ListPricingPlansOutput = {
  /** The billing period for which the described pricing plans are applicable. */
  billingPeriod?: string;
  /** A list of PricingPlanListElement retrieved. */
  pricingPlans?: PricingPlanListElement[];
  /** The pagination token that's used on subsequent calls to get pricing plans. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingPlansOutputSchema: Schema<ListPricingPlansOutput> = s.object<ListPricingPlansOutput>(
  {
    billingPeriod: s.optional(s.string()),
    pricingPlans: s.optional(s.array(s.lazy(() => pricingPlanListElementSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      billingPeriod: "BillingPeriod",
      pricingPlans: "PricingPlans",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
