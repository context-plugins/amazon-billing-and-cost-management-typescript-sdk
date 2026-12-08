import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listBillingGroupsFilterSchema, type ListBillingGroupsFilter } from "./list-billing-groups-filter.js";

export type ListBillingGroupsRequest = {
  /** The preferred billing period to get billing groups. */
  billingPeriod?: string;
  /** The maximum number of billing groups to retrieve. */
  maxResults?: number;
  /** The pagination token that's used on subsequent calls to get billing groups. */
  nextToken?: string;
  filters?: ListBillingGroupsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingGroupsRequestSchema: Schema<ListBillingGroupsRequest> =
  s.object<ListBillingGroupsRequest>(
    {
      billingPeriod: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.lazy(() => listBillingGroupsFilterSchema)),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
