import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListInvoiceSummaries = {
  InvoicingListInvoiceSummaries: "Invoicing.ListInvoiceSummaries",
} as const;
export type XAmzTargetListInvoiceSummaries =
  | (typeof XAmzTargetListInvoiceSummaries)[keyof typeof XAmzTargetListInvoiceSummaries]
  | (string & {});

export const xAmzTargetListInvoiceSummariesSchema: EnumSchema<XAmzTargetListInvoiceSummaries> =
  s.enumOf<XAmzTargetListInvoiceSummaries>(XAmzTargetListInvoiceSummaries);
