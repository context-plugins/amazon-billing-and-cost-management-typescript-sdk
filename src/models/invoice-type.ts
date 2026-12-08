import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of invoice. */
export const InvoiceType = {
  Invoice: "INVOICE",
  CreditMemo: "CREDIT_MEMO",
  PaymentReceipt: "PAYMENT_RECEIPT",
} as const;
export type InvoiceType = (typeof InvoiceType)[keyof typeof InvoiceType] | (string & {});

export const invoiceTypeSchema: EnumSchema<InvoiceType> = s.enumOf<InvoiceType>(InvoiceType);
