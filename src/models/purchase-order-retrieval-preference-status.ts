import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated status of the purchase order retrieval preference. */
export const PurchaseOrderRetrievalPreferenceStatus = {
  PendingVerification: "PENDING_VERIFICATION",
  Validated: "VALIDATED",
  TestInitialized: "TEST_INITIALIZED",
  TestInitializationFailed: "TEST_INITIALIZATION_FAILED",
  TestFailed: "TEST_FAILED",
  Active: "ACTIVE",
  Suspended: "SUSPENDED",
} as const;
export type PurchaseOrderRetrievalPreferenceStatus =
  | (typeof PurchaseOrderRetrievalPreferenceStatus)[keyof typeof PurchaseOrderRetrievalPreferenceStatus]
  | (string & {});

export const purchaseOrderRetrievalPreferenceStatusSchema: EnumSchema<PurchaseOrderRetrievalPreferenceStatus> =
  s.enumOf<PurchaseOrderRetrievalPreferenceStatus>(PurchaseOrderRetrievalPreferenceStatus);
