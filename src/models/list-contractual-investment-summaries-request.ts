import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListContractualInvestmentSummariesRequest = {
  /** The Amazon Resource Name (ARN) of the contract whose investment summaries you want to list. */
  contractArn: string;
  /** The pagination token that indicates the next set of results to retrieve. */
  nextToken?: string;
  /**
   * The maximum number of investment summaries to return in a single call. Minimum value of 1,
   * maximum value of 100.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContractualInvestmentSummariesRequestSchema: Schema<ListContractualInvestmentSummariesRequest> =
  s.object<ListContractualInvestmentSummariesRequest>(
    {
      contractArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
