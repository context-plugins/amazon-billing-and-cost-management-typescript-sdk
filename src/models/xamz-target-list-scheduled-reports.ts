import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListScheduledReports = {
  AwsbcmDashboardsServiceListScheduledReports: "AWSBCMDashboardsService.ListScheduledReports",
} as const;
export type XAmzTargetListScheduledReports =
  | (typeof XAmzTargetListScheduledReports)[keyof typeof XAmzTargetListScheduledReports]
  | (string & {});

export const xAmzTargetListScheduledReportsSchema: EnumSchema<XAmzTargetListScheduledReports> =
  s.enumOf<XAmzTargetListScheduledReports>(XAmzTargetListScheduledReports);
