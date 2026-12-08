import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetScheduledReport = {
  AwsbcmDashboardsServiceGetScheduledReport: "AWSBCMDashboardsService.GetScheduledReport",
} as const;
export type XAmzTargetGetScheduledReport =
  | (typeof XAmzTargetGetScheduledReport)[keyof typeof XAmzTargetGetScheduledReport]
  | (string & {});

export const xAmzTargetGetScheduledReportSchema: EnumSchema<XAmzTargetGetScheduledReport> =
  s.enumOf<XAmzTargetGetScheduledReport>(XAmzTargetGetScheduledReport);
