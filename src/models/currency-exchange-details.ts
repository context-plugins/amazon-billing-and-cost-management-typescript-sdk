import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CurrencyExchangeDetails = {
  /** The exchange source currency. */
  sourceCurrencyCode?: string;
  /** The exchange target currency. */
  targetCurrencyCode?: string;
  /** The currency exchange rate. */
  rate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currencyExchangeDetailsSchema: Schema<CurrencyExchangeDetails> =
  s.object<CurrencyExchangeDetails>(
    {
      sourceCurrencyCode: s.optional(s.string()),
      targetCurrencyCode: s.optional(s.string()),
      rate: s.optional(s.string()),
      _keysMap: {
        sourceCurrencyCode: "SourceCurrencyCode",
        targetCurrencyCode: "TargetCurrencyCode",
        rate: "Rate",
      },
    },
    { additionalProperties: s.json() },
  );
