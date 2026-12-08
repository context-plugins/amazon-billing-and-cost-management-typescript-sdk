import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  creditAllocationHistoryEntrySchema,
  type CreditAllocationHistoryEntry,
} from "./credit-allocation-history-entry.js";

export type GetCreditAllocationHistoryResponse = {
  /** Allocation entries sorted by billingMonth in descending order. */
  creditAllocationHistoryList?: CreditAllocationHistoryEntry[];
  /**
   * true when data could not be retrieved for one or more billing months. The failedMonths field
   * lists which months are missing.
   */
  partialResults: boolean;
  /**
   * Billing months in YYYY-MM format that failed to return data. Non-empty only when partialResults
   * is true.
   */
  failedMonths?: string[];
  /**
   * Pagination token. Present when more pages are available; null when there are no more results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCreditAllocationHistoryResponseSchema: Schema<GetCreditAllocationHistoryResponse> =
  s.object<GetCreditAllocationHistoryResponse>(
    {
      creditAllocationHistoryList: s.optional(s.array(s.lazy(() => creditAllocationHistoryEntrySchema))),
      partialResults: s.boolean(),
      failedMonths: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
