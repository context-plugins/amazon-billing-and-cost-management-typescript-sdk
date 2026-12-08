import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBusinessSupportAccountChargesRequest = {
  /**
   * The billing month to retrieve Business Support charges for, in YYYY-MM format. You can request
   * the current month (charges will be estimated) or a past month (charges will be finalized).
   */
  billingMonth: string;
  /**
   * The linked account ID to filter results to a specific account. If you don't specify a value,
   * the response includes charges for all linked accounts.
   */
  accountId?: string;
  /** The maximum number of results to return per page. Default is 100. */
  maxResults?: number;
  /** The pagination token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBusinessSupportAccountChargesRequestSchema: Schema<ListBusinessSupportAccountChargesRequest> =
  s.object<ListBusinessSupportAccountChargesRequest>(
    {
      billingMonth: s.string(),
      accountId: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
