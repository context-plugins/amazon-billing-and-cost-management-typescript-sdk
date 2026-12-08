import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProcurementPortals = {
  InvoicingListProcurementPortals: "Invoicing.ListProcurementPortals",
} as const;
export type XAmzTargetListProcurementPortals =
  | (typeof XAmzTargetListProcurementPortals)[keyof typeof XAmzTargetListProcurementPortals]
  | (string & {});

export const xAmzTargetListProcurementPortalsSchema: EnumSchema<XAmzTargetListProcurementPortals> =
  s.enumOf<XAmzTargetListProcurementPortals>(XAmzTargetListProcurementPortals);
