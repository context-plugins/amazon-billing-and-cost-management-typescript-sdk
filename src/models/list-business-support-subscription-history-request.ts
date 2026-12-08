import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBusinessSupportSubscriptionHistoryRequest = {
  /**
   * The billing month to retrieve subscription contracts for, in YYYY-MM format. If you don't
   * specify a value, defaults to the current month.
   */
  billingMonth?: string;
  /**
   * The account ID to filter results to a specific account. If you don't specify a value, the
   * response includes subscription history for all accounts.
   */
  accountId?: string;
  /** The start date to filter subscription contracts from. */
  startDate?: string;
  /** The end date to filter subscription contracts to. */
  endDate?: string;
  /** The maximum number of results to return per page. Default is 100. */
  maxResults?: number;
  /** The pagination token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBusinessSupportSubscriptionHistoryRequestSchema: Schema<ListBusinessSupportSubscriptionHistoryRequest> =
  s.object<ListBusinessSupportSubscriptionHistoryRequest>(
    {
      billingMonth: s.optional(s.string()),
      accountId: s.optional(s.string()),
      startDate: s.optional(s.string()),
      endDate: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
