import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listPricingPlansFilterSchema, type ListPricingPlansFilter } from "./list-pricing-plans-filter.js";

export type ListPricingPlansRequest = {
  /** The preferred billing period to get pricing plan. */
  billingPeriod?: string;
  filters?: ListPricingPlansFilter;
  /** The maximum number of pricing plans to retrieve. */
  maxResults?: number;
  /** The pagination token that's used on subsequent call to get pricing plans. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingPlansRequestSchema: Schema<ListPricingPlansRequest> =
  s.object<ListPricingPlansRequest>(
    {
      billingPeriod: s.optional(s.string()),
      filters: s.optional(s.lazy(() => listPricingPlansFilterSchema)),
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
