import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { investmentSummarySchema, type InvestmentSummary } from "./investment-summary.js";

export type ListContractualInvestmentSummariesResponse = {
  /**
   * The list of investment summaries under the contract. It includes the investment name, maximum
   * investment amount, and investment type. It does not provide investment details. Use this to
   * know if the contract has investment terms and what type.
   */
  items: InvestmentSummary[];
  /** The pagination token to use on subsequent calls to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContractualInvestmentSummariesResponseSchema: Schema<ListContractualInvestmentSummariesResponse> =
  s.object<ListContractualInvestmentSummariesResponse>(
    {
      items: s.array(s.lazy(() => investmentSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
