import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPricingRulesAssociatedToPricingPlanOutput = {
  /** The billing period for which the pricing rule associations are listed. */
  billingPeriod?: string;
  /** The Amazon Resource Name (ARN) of the pricing plan for which associations are listed. */
  pricingPlanArn?: string;
  /** A list containing pricing rules that are associated with the requested pricing plan. */
  pricingRuleArns?: string[];
  /** The pagination token to be used on subsequent calls. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingRulesAssociatedToPricingPlanOutputSchema: Schema<ListPricingRulesAssociatedToPricingPlanOutput> =
  s.object<ListPricingRulesAssociatedToPricingPlanOutput>(
    {
      billingPeriod: s.optional(s.string()),
      pricingPlanArn: s.optional(s.string()),
      pricingRuleArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        pricingPlanArn: "PricingPlanArn",
        pricingRuleArns: "PricingRuleArns",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
