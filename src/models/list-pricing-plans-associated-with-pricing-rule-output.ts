import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPricingPlansAssociatedWithPricingRuleOutput = {
  /** The pricing plan billing period for which associations will be listed. */
  billingPeriod?: string;
  /** The pricing rule Amazon Resource Name (ARN) for which associations will be listed. */
  pricingRuleArn?: string;
  /** The list containing pricing plans that are associated with the requested pricing rule. */
  pricingPlanArns?: string[];
  /** The pagination token to be used on subsequent calls. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingPlansAssociatedWithPricingRuleOutputSchema: Schema<ListPricingPlansAssociatedWithPricingRuleOutput> =
  s.object<ListPricingPlansAssociatedWithPricingRuleOutput>(
    {
      billingPeriod: s.optional(s.string()),
      pricingRuleArn: s.optional(s.string()),
      pricingPlanArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        pricingRuleArn: "PricingRuleArn",
        pricingPlanArns: "PricingPlanArns",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
