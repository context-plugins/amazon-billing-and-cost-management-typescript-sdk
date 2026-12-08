import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteProcurementPortalPreference = {
  InvoicingDeleteProcurementPortalPreference: "Invoicing.DeleteProcurementPortalPreference",
} as const;
export type XAmzTargetDeleteProcurementPortalPreference =
  | (typeof XAmzTargetDeleteProcurementPortalPreference)[keyof typeof XAmzTargetDeleteProcurementPortalPreference]
  | (string & {});

export const xAmzTargetDeleteProcurementPortalPreferenceSchema: EnumSchema<XAmzTargetDeleteProcurementPortalPreference> =
  s.enumOf<XAmzTargetDeleteProcurementPortalPreference>(XAmzTargetDeleteProcurementPortalPreference);
