import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";

export type InvestmentRestriction = {
  amount: Amount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investmentRestrictionSchema: Schema<InvestmentRestriction> = s.object<InvestmentRestriction>(
  {
    amount: amountSchema,
  },
  { additionalProperties: s.json() },
);
