import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInvoiceUnit = {
  InvoicingGetInvoiceUnit: "Invoicing.GetInvoiceUnit",
} as const;
export type XAmzTargetGetInvoiceUnit =
  | (typeof XAmzTargetGetInvoiceUnit)[keyof typeof XAmzTargetGetInvoiceUnit]
  | (string & {});

export const xAmzTargetGetInvoiceUnitSchema: EnumSchema<XAmzTargetGetInvoiceUnit> =
  s.enumOf<XAmzTargetGetInvoiceUnit>(XAmzTargetGetInvoiceUnit);
