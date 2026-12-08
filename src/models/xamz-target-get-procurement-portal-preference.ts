import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetProcurementPortalPreference = {
  InvoicingGetProcurementPortalPreference: "Invoicing.GetProcurementPortalPreference",
} as const;
export type XAmzTargetGetProcurementPortalPreference =
  | (typeof XAmzTargetGetProcurementPortalPreference)[keyof typeof XAmzTargetGetProcurementPortalPreference]
  | (string & {});

export const xAmzTargetGetProcurementPortalPreferenceSchema: EnumSchema<XAmzTargetGetProcurementPortalPreference> =
  s.enumOf<XAmzTargetGetProcurementPortalPreference>(XAmzTargetGetProcurementPortalPreference);
