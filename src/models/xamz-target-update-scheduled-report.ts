import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateScheduledReport = {
  AwsbcmDashboardsServiceUpdateScheduledReport: "AWSBCMDashboardsService.UpdateScheduledReport",
} as const;
export type XAmzTargetUpdateScheduledReport =
  | (typeof XAmzTargetUpdateScheduledReport)[keyof typeof XAmzTargetUpdateScheduledReport]
  | (string & {});

export const xAmzTargetUpdateScheduledReportSchema: EnumSchema<XAmzTargetUpdateScheduledReport> =
  s.enumOf<XAmzTargetUpdateScheduledReport>(XAmzTargetUpdateScheduledReport);
