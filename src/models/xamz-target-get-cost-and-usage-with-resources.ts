import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCostAndUsageWithResources = {
  AwsInsightsIndexServiceGetCostAndUsageWithResources: "AWSInsightsIndexService.GetCostAndUsageWithResources",
} as const;
export type XAmzTargetGetCostAndUsageWithResources =
  | (typeof XAmzTargetGetCostAndUsageWithResources)[keyof typeof XAmzTargetGetCostAndUsageWithResources]
  | (string & {});

export const xAmzTargetGetCostAndUsageWithResourcesSchema: EnumSchema<XAmzTargetGetCostAndUsageWithResources> =
  s.enumOf<XAmzTargetGetCostAndUsageWithResources>(XAmzTargetGetCostAndUsageWithResources);
