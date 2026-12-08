import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { investmentAttestationSchema, type InvestmentAttestation } from "./investment-attestation.js";

export type ListContractualInvestmentAttestationsResponse = {
  /** The list of investment attestations submitted under the contract. */
  items: InvestmentAttestation[];
  /** The pagination token to use on subsequent calls to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContractualInvestmentAttestationsResponseSchema: Schema<ListContractualInvestmentAttestationsResponse> =
  s.object<ListContractualInvestmentAttestationsResponse>(
    {
      items: s.array(s.lazy(() => investmentAttestationSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
