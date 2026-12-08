import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInvoicePdfRequest = {
  /** Your unique invoice ID. */
  invoiceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInvoicePdfRequestSchema: Schema<GetInvoicePdfRequest> = s.object<GetInvoicePdfRequest>(
  {
    invoiceId: s.string(),
    _keysMap: {
      invoiceId: "InvoiceId",
    },
  },
  { additionalProperties: s.json() },
);
