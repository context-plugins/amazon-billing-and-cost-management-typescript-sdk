import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";

export type MilestoneBasedInvestment = {
  /**
   * The identifier of the investment, as returned by ListContractualInvestments. This value is 1–36
   * characters.
   */
  investmentId: string;
  investmentValue: Amount;
  /** The date on which the investment is disbursed to the investment accounts. */
  investmentDisbursedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const milestoneBasedInvestmentSchema: Schema<MilestoneBasedInvestment> =
  s.object<MilestoneBasedInvestment>(
    {
      investmentId: s.string(),
      investmentValue: amountSchema,
      investmentDisbursedAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
