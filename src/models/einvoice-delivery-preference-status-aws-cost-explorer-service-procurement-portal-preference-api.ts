import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the e-invoice delivery preference. */
export const EinvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi = {
  PendingVerification: "PENDING_VERIFICATION",
  Validated: "VALIDATED",
  TestInitialized: "TEST_INITIALIZED",
  TestInitializationFailed: "TEST_INITIALIZATION_FAILED",
  TestFailed: "TEST_FAILED",
  Active: "ACTIVE",
  Suspended: "SUSPENDED",
} as const;
export type EinvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi =
  | (typeof EinvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi)[keyof typeof EinvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi]
  | (string & {});

export const einvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApiSchema: EnumSchema<EinvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi> =
  s.enumOf<EinvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi>(
    EinvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi,
  );
