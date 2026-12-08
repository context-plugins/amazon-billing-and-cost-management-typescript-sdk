import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";

export type InvestmentDistribution = {
  /**
   * The recipient Amazon Web Services account ID that receives this portion of the investment. This
   * must be one of the eligible investment accounts on the contract.
   */
  accountId: string;
  investmentAmount: Amount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investmentDistributionSchema: Schema<InvestmentDistribution> = s.object<InvestmentDistribution>(
  {
    accountId: s.string(),
    investmentAmount: amountSchema,
  },
  { additionalProperties: s.json() },
);
