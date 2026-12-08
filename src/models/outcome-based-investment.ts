import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";
import { intervalSchema, type Interval } from "./interval.js";
import { investmentMultiplierSchema, type InvestmentMultiplier } from "./investment-multiplier.js";
import { investmentRestrictionSchema, type InvestmentRestriction } from "./investment-restriction.js";

export type OutcomeBasedInvestment = {
  /**
   * The identifier of the investment, as returned by ListContractualInvestments. This value is 1–36
   * characters.
   */
  investmentId: string;
  /**
   * The description of what must be completed to attest the outcome. This value is 1–2048
   * characters.
   */
  outcomeDescription: string;
  attestationWindow: Interval;
  /**
   * The restrictions that cap the value that can be disbursed for the investment. The list contains
   * at most 10 restrictions.
   */
  investmentRestrictions?: InvestmentRestriction[];
  /**
   * The multipliers used to compute the investment value from the attestation input. The list
   * contains at most 200 multipliers. Multipliers are derived from the terms of the private pricing
   * contract.
   */
  investmentMultipliers?: InvestmentMultiplier[];
  disbursedValue: Amount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outcomeBasedInvestmentSchema: Schema<OutcomeBasedInvestment> = s.object<OutcomeBasedInvestment>(
  {
    investmentId: s.string(),
    outcomeDescription: s.string(),
    attestationWindow: intervalSchema,
    investmentRestrictions: s.optional(s.array(s.lazy(() => investmentRestrictionSchema))),
    investmentMultipliers: s.optional(s.array(s.lazy(() => investmentMultiplierSchema))),
    disbursedValue: amountSchema,
  },
  { additionalProperties: s.json() },
);
