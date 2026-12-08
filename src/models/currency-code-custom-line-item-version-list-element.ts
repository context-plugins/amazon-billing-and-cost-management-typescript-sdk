import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The charge value currency of the custom line item. */
export const CurrencyCodeCustomLineItemVersionListElement = {
  Usd: "USD",
  Cny: "CNY",
} as const;
export type CurrencyCodeCustomLineItemVersionListElement =
  | (typeof CurrencyCodeCustomLineItemVersionListElement)[keyof typeof CurrencyCodeCustomLineItemVersionListElement]
  | (string & {});

export const currencyCodeCustomLineItemVersionListElementSchema: EnumSchema<CurrencyCodeCustomLineItemVersionListElement> =
  s.enumOf<CurrencyCodeCustomLineItemVersionListElement>(CurrencyCodeCustomLineItemVersionListElement);
