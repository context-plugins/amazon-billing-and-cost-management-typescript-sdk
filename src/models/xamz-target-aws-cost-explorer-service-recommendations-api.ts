import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceRecommendationsApi = {
  CostOptimizationHubServiceGetRecommendation: "CostOptimizationHubService.GetRecommendation",
} as const;
export type XAmzTargetAwsCostExplorerServiceRecommendationsApi =
  | (typeof XAmzTargetAwsCostExplorerServiceRecommendationsApi)[keyof typeof XAmzTargetAwsCostExplorerServiceRecommendationsApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceRecommendationsApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceRecommendationsApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceRecommendationsApi>(
    XAmzTargetAwsCostExplorerServiceRecommendationsApi,
  );
