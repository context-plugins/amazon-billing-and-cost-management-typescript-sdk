import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the e-invoice delivery preference in this summary. */
export const EinvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummary = {
  PendingVerification: "PENDING_VERIFICATION",
  Validated: "VALIDATED",
  TestInitialized: "TEST_INITIALIZED",
  TestInitializationFailed: "TEST_INITIALIZATION_FAILED",
  TestFailed: "TEST_FAILED",
  Active: "ACTIVE",
  Suspended: "SUSPENDED",
} as const;
export type EinvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummary =
  | (typeof EinvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummary)[keyof typeof EinvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummary]
  | (string & {});

export const einvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummarySchema: EnumSchema<EinvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummary> =
  s.enumOf<EinvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummary>(
    EinvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummary,
  );
