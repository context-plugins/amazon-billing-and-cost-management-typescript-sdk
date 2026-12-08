import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listCustomLineItemsFilterSchema,
  type ListCustomLineItemsFilter,
} from "./list-custom-line-items-filter.js";

export type ListCustomLineItemsRequest = {
  /** The preferred billing period to get custom line items (FFLIs). */
  billingPeriod?: string;
  /** The maximum number of billing groups to retrieve. */
  maxResults?: number;
  /** The pagination token that's used on subsequent calls to get custom line items (FFLIs). */
  nextToken?: string;
  filters?: ListCustomLineItemsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomLineItemsRequestSchema: Schema<ListCustomLineItemsRequest> =
  s.object<ListCustomLineItemsRequest>(
    {
      billingPeriod: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.lazy(() => listCustomLineItemsFilterSchema)),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
