import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAnomalyMonitor = {
  AwsInsightsIndexServiceUpdateAnomalyMonitor: "AWSInsightsIndexService.UpdateAnomalyMonitor",
} as const;
export type XAmzTargetUpdateAnomalyMonitor =
  | (typeof XAmzTargetUpdateAnomalyMonitor)[keyof typeof XAmzTargetUpdateAnomalyMonitor]
  | (string & {});

export const xAmzTargetUpdateAnomalyMonitorSchema: EnumSchema<XAmzTargetUpdateAnomalyMonitor> =
  s.enumOf<XAmzTargetUpdateAnomalyMonitor>(XAmzTargetUpdateAnomalyMonitor);
