import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListInvoiceUnits = {
  InvoicingListInvoiceUnits: "Invoicing.ListInvoiceUnits",
} as const;
export type XAmzTargetListInvoiceUnits =
  | (typeof XAmzTargetListInvoiceUnits)[keyof typeof XAmzTargetListInvoiceUnits]
  | (string & {});

export const xAmzTargetListInvoiceUnitsSchema: EnumSchema<XAmzTargetListInvoiceUnits> =
  s.enumOf<XAmzTargetListInvoiceUnits>(XAmzTargetListInvoiceUnits);
