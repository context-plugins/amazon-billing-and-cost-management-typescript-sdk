import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInvoicePdf = {
  InvoicingGetInvoicePdf: "Invoicing.GetInvoicePDF",
} as const;
export type XAmzTargetGetInvoicePdf =
  | (typeof XAmzTargetGetInvoicePdf)[keyof typeof XAmzTargetGetInvoicePdf]
  | (string & {});

export const xAmzTargetGetInvoicePdfSchema: EnumSchema<XAmzTargetGetInvoicePdf> =
  s.enumOf<XAmzTargetGetInvoicePdf>(XAmzTargetGetInvoicePdf);
