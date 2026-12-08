import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCreditAllocationHistoryRequest = {
  /**
   * The Amazon Web Services account ID whose allocation history to retrieve. Must be a 12-digit
   * numeric string.
   */
  accountId: string;
  /**
   * Filters the result to a single credit. When omitted, returns allocation entries for all
   * credits.
   */
  creditId?: number;
  /**
   * Inclusive start date as Unix epoch seconds. Must be on or before endDate. The range from
   * startDate to endDate cannot exceed 24 billing months.
   */
  startDate: string;
  /** Inclusive end date as Unix epoch seconds. */
  endDate: string;
  /**
   * Pagination token from a previous response. Pass the value returned in nextToken to retrieve the
   * next page of results.
   */
  nextToken?: string;
  /** The maximum number of records to return per page. Range: 1 to 1000. Default: 100. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCreditAllocationHistoryRequestSchema: Schema<GetCreditAllocationHistoryRequest> =
  s.object<GetCreditAllocationHistoryRequest>(
    {
      accountId: s.string(),
      creditId: s.optional(s.int()),
      startDate: s.string(),
      endDate: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
