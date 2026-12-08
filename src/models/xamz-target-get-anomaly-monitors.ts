import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAnomalyMonitors = {
  AwsInsightsIndexServiceGetAnomalyMonitors: "AWSInsightsIndexService.GetAnomalyMonitors",
} as const;
export type XAmzTargetGetAnomalyMonitors =
  | (typeof XAmzTargetGetAnomalyMonitors)[keyof typeof XAmzTargetGetAnomalyMonitors]
  | (string & {});

export const xAmzTargetGetAnomalyMonitorsSchema: EnumSchema<XAmzTargetGetAnomalyMonitors> =
  s.enumOf<XAmzTargetGetAnomalyMonitors>(XAmzTargetGetAnomalyMonitors);
