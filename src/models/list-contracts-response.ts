import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contractSummarySchema, type ContractSummary } from "./contract-summary.js";

export type ListContractsResponse = {
  /**
   * The list of contracts that your Amazon Web Services account is an eligible payer account of.
   */
  items: ContractSummary[];
  /** The pagination token to use on subsequent calls to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContractsResponseSchema: Schema<ListContractsResponse> = s.object<ListContractsResponse>(
  {
    items: s.array(s.lazy(() => contractSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
