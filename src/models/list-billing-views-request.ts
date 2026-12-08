import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activeTimeRangeSchema, type ActiveTimeRange } from "./active-time-range.js";
import {
  billingViewTypeListBillingViewsRequestSchema,
  type BillingViewTypeListBillingViewsRequest,
} from "./billing-view-type-list-billing-views-request.js";
import { stringSearchSchema, type StringSearch } from "./string-search.js";

export type ListBillingViewsRequest = {
  activeTimeRange?: ActiveTimeRange;
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arns?: string[];
  /** The type of billing view. */
  billingViewTypes?: BillingViewTypeListBillingViewsRequest[];
  /**
   * Filters the list of billing views by name. You can specify search criteria to match billing
   * view names based on the search option provided.
   */
  names?: StringSearch[];
  /** The list of owners of the billing view. */
  ownerAccountId?: string;
  /**
   * Filters the results to include only billing views that use the specified account as a source.
   */
  sourceAccountId?: string;
  /** The maximum number of billing views to retrieve. Default is 100. */
  maxResults?: number;
  /** The pagination token that is used on subsequent calls to list billing views. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingViewsRequestSchema: Schema<ListBillingViewsRequest> =
  s.object<ListBillingViewsRequest>(
    {
      activeTimeRange: s.optional(s.lazy(() => activeTimeRangeSchema)),
      arns: s.optional(s.array(s.string())),
      billingViewTypes: s.optional(s.array(s.lazy(() => billingViewTypeListBillingViewsRequestSchema))),
      names: s.optional(s.array(s.lazy(() => stringSearchSchema))),
      ownerAccountId: s.optional(s.string()),
      sourceAccountId: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
