import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of supplemental document. */
export const DocumentTypeSupplementalDocument = {
  GovernmentInvoice: "GOVERNMENT_INVOICE",
  TaxEInvoice: "TAX_E_INVOICE",
  PaymentReceipt: "PAYMENT_RECEIPT",
  Supplement: "SUPPLEMENT",
} as const;
export type DocumentTypeSupplementalDocument =
  | (typeof DocumentTypeSupplementalDocument)[keyof typeof DocumentTypeSupplementalDocument]
  | (string & {});

export const documentTypeSupplementalDocumentSchema: EnumSchema<DocumentTypeSupplementalDocument> =
  s.enumOf<DocumentTypeSupplementalDocument>(DocumentTypeSupplementalDocument);
