import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated status of the e-invoice delivery preference. */
export const EinvoiceDeliveryPreferenceStatus = {
  PendingVerification: "PENDING_VERIFICATION",
  Validated: "VALIDATED",
  TestInitialized: "TEST_INITIALIZED",
  TestInitializationFailed: "TEST_INITIALIZATION_FAILED",
  TestFailed: "TEST_FAILED",
  Active: "ACTIVE",
  Suspended: "SUSPENDED",
} as const;
export type EinvoiceDeliveryPreferenceStatus =
  | (typeof EinvoiceDeliveryPreferenceStatus)[keyof typeof EinvoiceDeliveryPreferenceStatus]
  | (string & {});

export const einvoiceDeliveryPreferenceStatusSchema: EnumSchema<EinvoiceDeliveryPreferenceStatus> =
  s.enumOf<EinvoiceDeliveryPreferenceStatus>(EinvoiceDeliveryPreferenceStatus);
