import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The frequency of the invoice. */
export const InvoiceFrequency = {
  OneTime: "ONE_TIME",
  Recurring: "RECURRING",
} as const;
export type InvoiceFrequency = (typeof InvoiceFrequency)[keyof typeof InvoiceFrequency] | (string & {});

export const invoiceFrequencySchema: EnumSchema<InvoiceFrequency> =
  s.enumOf<InvoiceFrequency>(InvoiceFrequency);
