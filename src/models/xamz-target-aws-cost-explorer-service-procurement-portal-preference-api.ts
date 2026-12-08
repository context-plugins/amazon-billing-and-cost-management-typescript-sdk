import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi = {
  InvoicingCreateProcurementPortalPreference: "Invoicing.CreateProcurementPortalPreference",
} as const;
export type XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi =
  | (typeof XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi)[keyof typeof XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi>(
    XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi,
  );
