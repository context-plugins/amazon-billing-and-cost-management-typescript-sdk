import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSendProcurementPortalValidation = {
  InvoicingSendProcurementPortalValidation: "Invoicing.SendProcurementPortalValidation",
} as const;
export type XAmzTargetSendProcurementPortalValidation =
  | (typeof XAmzTargetSendProcurementPortalValidation)[keyof typeof XAmzTargetSendProcurementPortalValidation]
  | (string & {});

export const xAmzTargetSendProcurementPortalValidationSchema: EnumSchema<XAmzTargetSendProcurementPortalValidation> =
  s.enumOf<XAmzTargetSendProcurementPortalValidation>(XAmzTargetSendProcurementPortalValidation);
