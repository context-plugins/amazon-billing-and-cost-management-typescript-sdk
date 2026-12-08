import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCostComparisonDrivers = {
  AwsInsightsIndexServiceGetCostComparisonDrivers: "AWSInsightsIndexService.GetCostComparisonDrivers",
} as const;
export type XAmzTargetGetCostComparisonDrivers =
  | (typeof XAmzTargetGetCostComparisonDrivers)[keyof typeof XAmzTargetGetCostComparisonDrivers]
  | (string & {});

export const xAmzTargetGetCostComparisonDriversSchema: EnumSchema<XAmzTargetGetCostComparisonDrivers> =
  s.enumOf<XAmzTargetGetCostComparisonDrivers>(XAmzTargetGetCostComparisonDrivers);
