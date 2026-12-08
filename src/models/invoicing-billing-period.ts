import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoicingBillingPeriod = {
  /** The billing period month. */
  month: number;
  /** The billing period year. */
  year: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingBillingPeriodSchema: Schema<InvoicingBillingPeriod> = s.object<InvoicingBillingPeriod>(
  {
    month: s.int(),
    year: s.int(),
    _keysMap: {
      month: "Month",
      year: "Year",
    },
  },
  { additionalProperties: s.json() },
);
