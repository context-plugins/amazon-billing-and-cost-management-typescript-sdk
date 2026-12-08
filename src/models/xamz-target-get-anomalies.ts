import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAnomalies = {
  AwsInsightsIndexServiceGetAnomalies: "AWSInsightsIndexService.GetAnomalies",
} as const;
export type XAmzTargetGetAnomalies =
  | (typeof XAmzTargetGetAnomalies)[keyof typeof XAmzTargetGetAnomalies]
  | (string & {});

export const xAmzTargetGetAnomaliesSchema: EnumSchema<XAmzTargetGetAnomalies> =
  s.enumOf<XAmzTargetGetAnomalies>(XAmzTargetGetAnomalies);
