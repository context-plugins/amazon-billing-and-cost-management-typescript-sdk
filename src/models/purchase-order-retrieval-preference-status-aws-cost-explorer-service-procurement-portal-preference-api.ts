import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the purchase order retrieval preference. */
export const PurchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi = {
  PendingVerification: "PENDING_VERIFICATION",
  Validated: "VALIDATED",
  TestInitialized: "TEST_INITIALIZED",
  TestInitializationFailed: "TEST_INITIALIZATION_FAILED",
  TestFailed: "TEST_FAILED",
  Active: "ACTIVE",
  Suspended: "SUSPENDED",
} as const;
export type PurchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi =
  | (typeof PurchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi)[keyof typeof PurchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi]
  | (string & {});

export const purchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApiSchema: EnumSchema<PurchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi> =
  s.enumOf<PurchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi>(
    PurchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi,
  );
