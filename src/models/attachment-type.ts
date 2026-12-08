import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AttachmentType = {
  InvoicePdf: "INVOICE_PDF",
  RfpPdf: "RFP_PDF",
} as const;
export type AttachmentType = (typeof AttachmentType)[keyof typeof AttachmentType] | (string & {});

export const attachmentTypeSchema: EnumSchema<AttachmentType> = s.enumOf<AttachmentType>(AttachmentType);
