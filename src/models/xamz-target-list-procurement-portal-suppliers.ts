import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProcurementPortalSuppliers = {
  InvoicingListProcurementPortalSuppliers: "Invoicing.ListProcurementPortalSuppliers",
} as const;
export type XAmzTargetListProcurementPortalSuppliers =
  | (typeof XAmzTargetListProcurementPortalSuppliers)[keyof typeof XAmzTargetListProcurementPortalSuppliers]
  | (string & {});

export const xAmzTargetListProcurementPortalSuppliersSchema: EnumSchema<XAmzTargetListProcurementPortalSuppliers> =
  s.enumOf<XAmzTargetListProcurementPortalSuppliers>(XAmzTargetListProcurementPortalSuppliers);
