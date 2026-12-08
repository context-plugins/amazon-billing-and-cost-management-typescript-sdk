import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingPreferenceSummarySchema,
  type BillingPreferenceSummary,
} from "./billing-preference-summary.js";

export type GetBillingPreferencesResponse = {
  /** The list of preference entries matching the request. */
  billingPreferences: BillingPreferenceSummary[];
  /**
   * Pagination token. Present when more pages are available; null when there are no more results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillingPreferencesResponseSchema: Schema<GetBillingPreferencesResponse> =
  s.object<GetBillingPreferencesResponse>(
    {
      billingPreferences: s.array(s.lazy(() => billingPreferenceSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
