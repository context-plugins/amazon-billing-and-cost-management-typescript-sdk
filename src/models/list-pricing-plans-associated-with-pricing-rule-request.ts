import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPricingPlansAssociatedWithPricingRuleRequest = {
  /** The pricing plan billing period for which associations will be listed. */
  billingPeriod?: string;
  /** The pricing rule Amazon Resource Name (ARN) for which associations will be listed. */
  pricingRuleArn: string;
  /** The optional maximum number of pricing rule associations to retrieve. */
  maxResults?: number;
  /** The optional pagination token returned by a previous call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingPlansAssociatedWithPricingRuleRequestSchema: Schema<ListPricingPlansAssociatedWithPricingRuleRequest> =
  s.object<ListPricingPlansAssociatedWithPricingRuleRequest>(
    {
      billingPeriod: s.optional(s.string()),
      pricingRuleArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        pricingRuleArn: "PricingRuleArn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
