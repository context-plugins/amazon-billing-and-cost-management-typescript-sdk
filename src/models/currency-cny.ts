import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The currency. */
export const CurrencyCny = {
  Cny: "CNY",
  Usd: "USD",
  Eur: "EUR",
} as const;
export type CurrencyCny = (typeof CurrencyCny)[keyof typeof CurrencyCny] | (string & {});

export const currencyCnySchema: EnumSchema<CurrencyCny> = s.enumOf<CurrencyCny>(CurrencyCny);
