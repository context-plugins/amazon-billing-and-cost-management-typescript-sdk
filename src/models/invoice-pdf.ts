import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { supplementalDocumentSchema, type SupplementalDocument } from "./supplemental-document.js";

export type InvoicePdf = {
  /** Your unique invoice ID. */
  invoiceId?: string;
  /** The pre-signed URL to download the invoice document. */
  documentUrl?: string;
  /** The pre-signed URL expiration date of the invoice document. */
  documentUrlExpirationDate?: string;
  /** List of supplemental documents associated with the invoice. */
  supplementalDocuments?: SupplementalDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicePdfSchema: Schema<InvoicePdf> = s.object<InvoicePdf>(
  {
    invoiceId: s.optional(s.string()),
    documentUrl: s.optional(s.string()),
    documentUrlExpirationDate: s.optional(s.string()),
    supplementalDocuments: s.optional(s.array(s.lazy(() => supplementalDocumentSchema))),
    _keysMap: {
      invoiceId: "InvoiceId",
      documentUrl: "DocumentUrl",
      documentUrlExpirationDate: "DocumentUrlExpirationDate",
      supplementalDocuments: "SupplementalDocuments",
    },
  },
  { additionalProperties: s.json() },
);
