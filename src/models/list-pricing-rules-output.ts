import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pricingRuleListElementSchema, type PricingRuleListElement } from "./pricing-rule-list-element.js";

export type ListPricingRulesOutput = {
  /** The billing period for which the described pricing rules are applicable. */
  billingPeriod?: string;
  /** A list containing the described pricing rules. */
  pricingRules?: PricingRuleListElement[];
  /** The pagination token that's used on subsequent calls to get pricing rules. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingRulesOutputSchema: Schema<ListPricingRulesOutput> = s.object<ListPricingRulesOutput>(
  {
    billingPeriod: s.optional(s.string()),
    pricingRules: s.optional(s.array(s.lazy(() => pricingRuleListElementSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      billingPeriod: "BillingPeriod",
      pricingRules: "PricingRules",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
