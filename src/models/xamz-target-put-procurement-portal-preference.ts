import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutProcurementPortalPreference = {
  InvoicingPutProcurementPortalPreference: "Invoicing.PutProcurementPortalPreference",
} as const;
export type XAmzTargetPutProcurementPortalPreference =
  | (typeof XAmzTargetPutProcurementPortalPreference)[keyof typeof XAmzTargetPutProcurementPortalPreference]
  | (string & {});

export const xAmzTargetPutProcurementPortalPreferenceSchema: EnumSchema<XAmzTargetPutProcurementPortalPreference> =
  s.enumOf<XAmzTargetPutProcurementPortalPreference>(XAmzTargetPutProcurementPortalPreference);
