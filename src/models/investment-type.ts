import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the investment summary. Valid values are MILESTONE_BASED and OUTCOME_BASED.
 * OUTCOME_BASED investments can be attested to, upon completion of outcomes. MILESTONE_BASED are
 * automatically triggered by Amazon Web Services, based on the time schedule in the contract.
 */
export const InvestmentType = {
  MilestoneBased: "MILESTONE_BASED",
  OutcomeBased: "OUTCOME_BASED",
} as const;
export type InvestmentType = (typeof InvestmentType)[keyof typeof InvestmentType] | (string & {});

export const investmentTypeSchema: EnumSchema<InvestmentType> = s.enumOf<InvestmentType>(InvestmentType);
