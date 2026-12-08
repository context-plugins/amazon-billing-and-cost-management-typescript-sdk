import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The currency of the estimated cost. */
export const CostCurrency = {
  Usd: "USD",
} as const;
export type CostCurrency = (typeof CostCurrency)[keyof typeof CostCurrency] | (string & {});

export const costCurrencySchema: EnumSchema<CostCurrency> = s.enumOf<CostCurrency>(CostCurrency);
