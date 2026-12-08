import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetVerifyProcurementPortalValidation = {
  InvoicingVerifyProcurementPortalValidation: "Invoicing.VerifyProcurementPortalValidation",
} as const;
export type XAmzTargetVerifyProcurementPortalValidation =
  | (typeof XAmzTargetVerifyProcurementPortalValidation)[keyof typeof XAmzTargetVerifyProcurementPortalValidation]
  | (string & {});

export const xAmzTargetVerifyProcurementPortalValidationSchema: EnumSchema<XAmzTargetVerifyProcurementPortalValidation> =
  s.enumOf<XAmzTargetVerifyProcurementPortalValidation>(XAmzTargetVerifyProcurementPortalValidation);
