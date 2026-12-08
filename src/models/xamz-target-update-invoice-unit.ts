import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateInvoiceUnit = {
  InvoicingUpdateInvoiceUnit: "Invoicing.UpdateInvoiceUnit",
} as const;
export type XAmzTargetUpdateInvoiceUnit =
  | (typeof XAmzTargetUpdateInvoiceUnit)[keyof typeof XAmzTargetUpdateInvoiceUnit]
  | (string & {});

export const xAmzTargetUpdateInvoiceUnitSchema: EnumSchema<XAmzTargetUpdateInvoiceUnit> =
  s.enumOf<XAmzTargetUpdateInvoiceUnit>(XAmzTargetUpdateInvoiceUnit);
