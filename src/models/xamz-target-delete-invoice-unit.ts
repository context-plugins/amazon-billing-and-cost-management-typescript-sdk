import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteInvoiceUnit = {
  InvoicingDeleteInvoiceUnit: "Invoicing.DeleteInvoiceUnit",
} as const;
export type XAmzTargetDeleteInvoiceUnit =
  | (typeof XAmzTargetDeleteInvoiceUnit)[keyof typeof XAmzTargetDeleteInvoiceUnit]
  | (string & {});

export const xAmzTargetDeleteInvoiceUnitSchema: EnumSchema<XAmzTargetDeleteInvoiceUnit> =
  s.enumOf<XAmzTargetDeleteInvoiceUnit>(XAmzTargetDeleteInvoiceUnit);
