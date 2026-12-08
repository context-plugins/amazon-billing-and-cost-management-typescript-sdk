import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The custom line item's charge value currency. Only one of the valid values can be used. */
export const CurrencyCode = {
  Usd: "USD",
  Cny: "CNY",
} as const;
export type CurrencyCode = (typeof CurrencyCode)[keyof typeof CurrencyCode] | (string & {});

export const currencyCodeSchema: EnumSchema<CurrencyCode> = s.enumOf<CurrencyCode>(CurrencyCode);
