import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listPricingRulesFilterSchema, type ListPricingRulesFilter } from "./list-pricing-rules-filter.js";

export type ListPricingRulesRequest = {
  /** The preferred billing period to get the pricing plan. */
  billingPeriod?: string;
  filters?: ListPricingRulesFilter;
  /** The maximum number of pricing rules to retrieve. */
  maxResults?: number;
  /** The pagination token that's used on subsequent call to get pricing rules. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingRulesRequestSchema: Schema<ListPricingRulesRequest> =
  s.object<ListPricingRulesRequest>(
    {
      billingPeriod: s.optional(s.string()),
      filters: s.optional(s.lazy(() => listPricingRulesFilterSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
