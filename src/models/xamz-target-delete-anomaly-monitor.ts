import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAnomalyMonitor = {
  AwsInsightsIndexServiceDeleteAnomalyMonitor: "AWSInsightsIndexService.DeleteAnomalyMonitor",
} as const;
export type XAmzTargetDeleteAnomalyMonitor =
  | (typeof XAmzTargetDeleteAnomalyMonitor)[keyof typeof XAmzTargetDeleteAnomalyMonitor]
  | (string & {});

export const xAmzTargetDeleteAnomalyMonitorSchema: EnumSchema<XAmzTargetDeleteAnomalyMonitor> =
  s.enumOf<XAmzTargetDeleteAnomalyMonitor>(XAmzTargetDeleteAnomalyMonitor);
