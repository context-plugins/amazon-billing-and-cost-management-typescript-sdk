import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRecommendations = {
  CostOptimizationHubServiceListRecommendations: "CostOptimizationHubService.ListRecommendations",
} as const;
export type XAmzTargetListRecommendations =
  | (typeof XAmzTargetListRecommendations)[keyof typeof XAmzTargetListRecommendations]
  | (string & {});

export const xAmzTargetListRecommendationsSchema: EnumSchema<XAmzTargetListRecommendations> =
  s.enumOf<XAmzTargetListRecommendations>(XAmzTargetListRecommendations);
