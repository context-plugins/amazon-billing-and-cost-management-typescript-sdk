import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteScheduledReport = {
  AwsbcmDashboardsServiceDeleteScheduledReport: "AWSBCMDashboardsService.DeleteScheduledReport",
} as const;
export type XAmzTargetDeleteScheduledReport =
  | (typeof XAmzTargetDeleteScheduledReport)[keyof typeof XAmzTargetDeleteScheduledReport]
  | (string & {});

export const xAmzTargetDeleteScheduledReportSchema: EnumSchema<XAmzTargetDeleteScheduledReport> =
  s.enumOf<XAmzTargetDeleteScheduledReport>(XAmzTargetDeleteScheduledReport);
