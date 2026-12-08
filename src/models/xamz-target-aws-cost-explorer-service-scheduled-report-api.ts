import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceScheduledReportApi = {
  AwsbcmDashboardsServiceCreateScheduledReport: "AWSBCMDashboardsService.CreateScheduledReport",
} as const;
export type XAmzTargetAwsCostExplorerServiceScheduledReportApi =
  | (typeof XAmzTargetAwsCostExplorerServiceScheduledReportApi)[keyof typeof XAmzTargetAwsCostExplorerServiceScheduledReportApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceScheduledReportApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceScheduledReportApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceScheduledReportApi>(
    XAmzTargetAwsCostExplorerServiceScheduledReportApi,
  );
