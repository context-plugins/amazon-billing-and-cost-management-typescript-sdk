import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listBillingGroupCostReportsFilterSchema,
  type ListBillingGroupCostReportsFilter,
} from "./list-billing-group-cost-reports-filter.js";

export type ListBillingGroupCostReportsRequest = {
  /** The preferred billing period for your report. */
  billingPeriod?: string;
  /** The maximum number of reports to retrieve. */
  maxResults?: number;
  /** The pagination token that's used on subsequent calls to get reports. */
  nextToken?: string;
  filters?: ListBillingGroupCostReportsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingGroupCostReportsRequestSchema: Schema<ListBillingGroupCostReportsRequest> =
  s.object<ListBillingGroupCostReportsRequest>(
    {
      billingPeriod: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.lazy(() => listBillingGroupCostReportsFilterSchema)),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
