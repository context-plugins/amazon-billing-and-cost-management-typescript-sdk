import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRecommendationSummaries = {
  CostOptimizationHubServiceListRecommendationSummaries:
    "CostOptimizationHubService.ListRecommendationSummaries",
} as const;
export type XAmzTargetListRecommendationSummaries =
  | (typeof XAmzTargetListRecommendationSummaries)[keyof typeof XAmzTargetListRecommendationSummaries]
  | (string & {});

export const xAmzTargetListRecommendationSummariesSchema: EnumSchema<XAmzTargetListRecommendationSummaries> =
  s.enumOf<XAmzTargetListRecommendationSummaries>(XAmzTargetListRecommendationSummaries);
