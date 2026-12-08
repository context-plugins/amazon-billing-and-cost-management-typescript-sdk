import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";
import { investmentTypeSchema, type InvestmentType } from "./investment-type.js";

export type InvestmentSummary = {
  /**
   * The identifier of the investment summary. Pass this value to ListContractualInvestments to list
   * the investments within the summary, and to CreateContractualInvestmentAttestation to attest an
   * investment. This value is 1–36 characters.
   */
  investmentSummaryId: string;
  /**
   * The name of the investment summary, used to reference the investment against a term in the
   * physical contract. This value is 1–400 characters.
   */
  investmentName: string;
  /**
   * The type of the investment summary. Valid values are MILESTONE_BASED and OUTCOME_BASED.
   * OUTCOME_BASED investments can be attested to, upon completion of outcomes. MILESTONE_BASED are
   * automatically triggered by Amazon Web Services, based on the time schedule in the contract.
   */
  investmentType: InvestmentType;
  maxAllowedInvestmentDisbursementValue?: Amount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investmentSummarySchema: Schema<InvestmentSummary> = s.object<InvestmentSummary>(
  {
    investmentSummaryId: s.string(),
    investmentName: s.string(),
    investmentType: investmentTypeSchema,
    maxAllowedInvestmentDisbursementValue: s.optional(s.lazy(() => amountSchema)),
  },
  { additionalProperties: s.json() },
);
