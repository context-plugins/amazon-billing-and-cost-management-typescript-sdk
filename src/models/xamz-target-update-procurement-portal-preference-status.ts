import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProcurementPortalPreferenceStatus = {
  InvoicingUpdateProcurementPortalPreferenceStatus: "Invoicing.UpdateProcurementPortalPreferenceStatus",
} as const;
export type XAmzTargetUpdateProcurementPortalPreferenceStatus =
  | (typeof XAmzTargetUpdateProcurementPortalPreferenceStatus)[keyof typeof XAmzTargetUpdateProcurementPortalPreferenceStatus]
  | (string & {});

export const xAmzTargetUpdateProcurementPortalPreferenceStatusSchema: EnumSchema<XAmzTargetUpdateProcurementPortalPreferenceStatus> =
  s.enumOf<XAmzTargetUpdateProcurementPortalPreferenceStatus>(
    XAmzTargetUpdateProcurementPortalPreferenceStatus,
  );
