import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EinvoiceDeliveryAttachmentType = {
  InvoicePdf: "INVOICE_PDF",
  RfpPdf: "RFP_PDF",
} as const;
export type EinvoiceDeliveryAttachmentType =
  | (typeof EinvoiceDeliveryAttachmentType)[keyof typeof EinvoiceDeliveryAttachmentType]
  | (string & {});

export const einvoiceDeliveryAttachmentTypeSchema: EnumSchema<EinvoiceDeliveryAttachmentType> =
  s.enumOf<EinvoiceDeliveryAttachmentType>(EinvoiceDeliveryAttachmentType);
