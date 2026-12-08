import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceDashboardApi = {
  AwsbcmDashboardsServiceCreateDashboard: "AWSBCMDashboardsService.CreateDashboard",
} as const;
export type XAmzTargetAwsCostExplorerServiceDashboardApi =
  | (typeof XAmzTargetAwsCostExplorerServiceDashboardApi)[keyof typeof XAmzTargetAwsCostExplorerServiceDashboardApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceDashboardApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceDashboardApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceDashboardApi>(XAmzTargetAwsCostExplorerServiceDashboardApi);
