import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceExportApi = {
  AwsBillingAndCostManagementDataExportsCreateExport: "AWSBillingAndCostManagementDataExports.CreateExport",
} as const;
export type XAmzTargetAwsCostExplorerServiceExportApi =
  | (typeof XAmzTargetAwsCostExplorerServiceExportApi)[keyof typeof XAmzTargetAwsCostExplorerServiceExportApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceExportApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceExportApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceExportApi>(XAmzTargetAwsCostExplorerServiceExportApi);
