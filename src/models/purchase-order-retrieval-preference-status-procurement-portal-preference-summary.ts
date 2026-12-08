import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the purchase order retrieval preference in this summary. */
export const PurchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummary = {
  PendingVerification: "PENDING_VERIFICATION",
  Validated: "VALIDATED",
  TestInitialized: "TEST_INITIALIZED",
  TestInitializationFailed: "TEST_INITIALIZATION_FAILED",
  TestFailed: "TEST_FAILED",
  Active: "ACTIVE",
  Suspended: "SUSPENDED",
} as const;
export type PurchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummary =
  | (typeof PurchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummary)[keyof typeof PurchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummary]
  | (string & {});

export const purchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummarySchema: EnumSchema<PurchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummary> =
  s.enumOf<PurchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummary>(
    PurchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummary,
  );
