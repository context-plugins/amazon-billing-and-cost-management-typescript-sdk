import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPricingRulesAssociatedToPricingPlanRequest = {
  /** The billing period for which the pricing rule associations are to be listed. */
  billingPeriod?: string;
  /** The Amazon Resource Name (ARN) of the pricing plan for which associations are to be listed. */
  pricingPlanArn: string;
  /** The optional maximum number of pricing rule associations to retrieve. */
  maxResults?: number;
  /** The optional pagination token returned by a previous call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingRulesAssociatedToPricingPlanRequestSchema: Schema<ListPricingRulesAssociatedToPricingPlanRequest> =
  s.object<ListPricingRulesAssociatedToPricingPlanRequest>(
    {
      billingPeriod: s.optional(s.string()),
      pricingPlanArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        pricingPlanArn: "PricingPlanArn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
