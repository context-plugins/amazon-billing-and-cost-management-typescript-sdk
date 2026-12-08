import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CurrencyDescribeSavingsPlansOfferingsRequest = {
  Cny: "CNY",
  Usd: "USD",
  Eur: "EUR",
} as const;
export type CurrencyDescribeSavingsPlansOfferingsRequest =
  | (typeof CurrencyDescribeSavingsPlansOfferingsRequest)[keyof typeof CurrencyDescribeSavingsPlansOfferingsRequest]
  | (string & {});

export const currencyDescribeSavingsPlansOfferingsRequestSchema: EnumSchema<CurrencyDescribeSavingsPlansOfferingsRequest> =
  s.enumOf<CurrencyDescribeSavingsPlansOfferingsRequest>(CurrencyDescribeSavingsPlansOfferingsRequest);
