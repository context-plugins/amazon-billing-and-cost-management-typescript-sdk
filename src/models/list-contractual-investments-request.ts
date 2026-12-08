import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListContractualInvestmentsRequest = {
  /** The Amazon Resource Name (ARN) of the contract that contains the investment summary. */
  contractArn: string;
  /** The identifier of the investment summary whose investments you want to list. */
  investmentSummaryId: string;
  /** The pagination token that indicates the next set of results to retrieve. */
  nextToken?: string;
  /**
   * The maximum number of investments to return in a single call. Minimum value of 1, maximum value
   * of 100.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContractualInvestmentsRequestSchema: Schema<ListContractualInvestmentsRequest> =
  s.object<ListContractualInvestmentsRequest>(
    {
      contractArn: s.string(),
      investmentSummaryId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
