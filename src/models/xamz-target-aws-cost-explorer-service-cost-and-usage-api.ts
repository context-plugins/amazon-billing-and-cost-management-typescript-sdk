import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceCostAndUsageApi = {
  AwsInsightsIndexServiceGetCostAndUsage: "AWSInsightsIndexService.GetCostAndUsage",
} as const;
export type XAmzTargetAwsCostExplorerServiceCostAndUsageApi =
  | (typeof XAmzTargetAwsCostExplorerServiceCostAndUsageApi)[keyof typeof XAmzTargetAwsCostExplorerServiceCostAndUsageApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceCostAndUsageApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceCostAndUsageApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceCostAndUsageApi>(XAmzTargetAwsCostExplorerServiceCostAndUsageApi);
