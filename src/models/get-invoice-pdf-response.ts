import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoicePdfSchema, type InvoicePdf } from "./invoice-pdf.js";

export type GetInvoicePdfResponse = {
  invoicePdf?: InvoicePdf;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInvoicePdfResponseSchema: Schema<GetInvoicePdfResponse> = s.object<GetInvoicePdfResponse>(
  {
    invoicePdf: s.optional(s.lazy(() => invoicePdfSchema)),
    _keysMap: {
      invoicePdf: "InvoicePDF",
    },
  },
  { additionalProperties: s.json() },
);
