import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListContractualInvestmentAttestationsRequest = {
  /** The Amazon Resource Name (ARN) of the contract whose attestations you want to list. */
  contractArn: string;
  /**
   * The identifier of a specific investment summary to filter the attestations by. If omitted,
   * attestations for all investment summaries in the contract are returned.
   */
  investmentSummaryId?: string;
  /** The pagination token that indicates the next set of results to retrieve. */
  nextToken?: string;
  /**
   * The maximum number of attestations to return in a single call. Minimum value of 1, maximum
   * value of 100.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContractualInvestmentAttestationsRequestSchema: Schema<ListContractualInvestmentAttestationsRequest> =
  s.object<ListContractualInvestmentAttestationsRequest>(
    {
      contractArn: s.string(),
      investmentSummaryId: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
