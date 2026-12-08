import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountBreakdownSchema, type AmountBreakdown } from "./amount-breakdown.js";
import { currencyExchangeDetailsSchema, type CurrencyExchangeDetails } from "./currency-exchange-details.js";

export type InvoiceCurrencyAmount = {
  /** The invoice currency amount. */
  totalAmount?: string;
  /** Details about the invoice total amount before tax. */
  totalAmountBeforeTax?: string;
  /** The currency dominion of the invoice document. */
  currencyCode?: string;
  amountBreakdown?: AmountBreakdown;
  currencyExchangeDetails?: CurrencyExchangeDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoiceCurrencyAmountSchema: Schema<InvoiceCurrencyAmount> = s.object<InvoiceCurrencyAmount>(
  {
    totalAmount: s.optional(s.string()),
    totalAmountBeforeTax: s.optional(s.string()),
    currencyCode: s.optional(s.string()),
    amountBreakdown: s.optional(s.lazy(() => amountBreakdownSchema)),
    currencyExchangeDetails: s.optional(s.lazy(() => currencyExchangeDetailsSchema)),
    _keysMap: {
      totalAmount: "TotalAmount",
      totalAmountBeforeTax: "TotalAmountBeforeTax",
      currencyCode: "CurrencyCode",
      amountBreakdown: "AmountBreakdown",
      currencyExchangeDetails: "CurrencyExchangeDetails",
    },
  },
  { additionalProperties: s.json() },
);
