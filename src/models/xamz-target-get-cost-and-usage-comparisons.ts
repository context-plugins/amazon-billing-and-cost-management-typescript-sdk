import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCostAndUsageComparisons = {
  AwsInsightsIndexServiceGetCostAndUsageComparisons: "AWSInsightsIndexService.GetCostAndUsageComparisons",
} as const;
export type XAmzTargetGetCostAndUsageComparisons =
  | (typeof XAmzTargetGetCostAndUsageComparisons)[keyof typeof XAmzTargetGetCostAndUsageComparisons]
  | (string & {});

export const xAmzTargetGetCostAndUsageComparisonsSchema: EnumSchema<XAmzTargetGetCostAndUsageComparisons> =
  s.enumOf<XAmzTargetGetCostAndUsageComparisons>(XAmzTargetGetCostAndUsageComparisons);
