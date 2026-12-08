import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { investmentSchema, type Investment } from "./investment.js";

export type ListContractualInvestmentsResponse = {
  /** The list of investments for the investment summary. */
  items: Investment[];
  /** The pagination token to use on subsequent calls to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContractualInvestmentsResponseSchema: Schema<ListContractualInvestmentsResponse> =
  s.object<ListContractualInvestmentsResponse>(
    {
      items: s.array(s.lazy(() => investmentSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
