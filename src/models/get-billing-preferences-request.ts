import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingFeatureFilterSchema, type BillingFeatureFilter } from "./billing-feature-filter.js";
import {
  featureGetBillingPreferencesRequestSchema,
  type FeatureGetBillingPreferencesRequest,
} from "./feature-get-billing-preferences-request.js";

export type GetBillingPreferencesRequest = {
  /**
   * Pagination token from a previous response. Pass the value returned in nextToken to retrieve the
   * next page of results.
   */
  nextToken?: string;
  /** The maximum number of records to return per page. Range: 1 to 50. Default: 50. */
  maxResults?: number;
  /**
   * The feature to retrieve. Specify exactly one value. Valid values: BILLING_ALERTS, RI_SHARING,
   * RI_SHARING_HISTORY, CREDIT_SHARING, CREDIT_SHARING_HISTORY, CREDIT_LEVEL_SHARING,
   * CREDIT_PREFERENCE_OPTIONS.
   */
  features: FeatureGetBillingPreferencesRequest[];
  /**
   * Filters to narrow results. Specify exactly one filter when supplied. The supported filter name
   * is PREFERENCE_KEY, which accepts 1 to 10 values to match preference keys.
   */
  filters?: BillingFeatureFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillingPreferencesRequestSchema: Schema<GetBillingPreferencesRequest> =
  s.object<GetBillingPreferencesRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      features: s.array(s.lazy(() => featureGetBillingPreferencesRequestSchema)),
      filters: s.optional(s.array(s.lazy(() => billingFeatureFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
