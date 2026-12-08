import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExecuteScheduledReport = {
  AwsbcmDashboardsServiceExecuteScheduledReport: "AWSBCMDashboardsService.ExecuteScheduledReport",
} as const;
export type XAmzTargetExecuteScheduledReport =
  | (typeof XAmzTargetExecuteScheduledReport)[keyof typeof XAmzTargetExecuteScheduledReport]
  | (string & {});

export const xAmzTargetExecuteScheduledReportSchema: EnumSchema<XAmzTargetExecuteScheduledReport> =
  s.enumOf<XAmzTargetExecuteScheduledReport>(XAmzTargetExecuteScheduledReport);
