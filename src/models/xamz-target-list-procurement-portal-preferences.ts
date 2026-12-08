import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProcurementPortalPreferences = {
  InvoicingListProcurementPortalPreferences: "Invoicing.ListProcurementPortalPreferences",
} as const;
export type XAmzTargetListProcurementPortalPreferences =
  | (typeof XAmzTargetListProcurementPortalPreferences)[keyof typeof XAmzTargetListProcurementPortalPreferences]
  | (string & {});

export const xAmzTargetListProcurementPortalPreferencesSchema: EnumSchema<XAmzTargetListProcurementPortalPreferences> =
  s.enumOf<XAmzTargetListProcurementPortalPreferences>(XAmzTargetListProcurementPortalPreferences);
