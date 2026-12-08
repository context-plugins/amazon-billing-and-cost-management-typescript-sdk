import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSavingsPlansPurchaseRecommendationGeneration = {
  AwsInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration:
    "AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration",
} as const;
export type XAmzTargetListSavingsPlansPurchaseRecommendationGeneration =
  | (typeof XAmzTargetListSavingsPlansPurchaseRecommendationGeneration)[keyof typeof XAmzTargetListSavingsPlansPurchaseRecommendationGeneration]
  | (string & {});

export const xAmzTargetListSavingsPlansPurchaseRecommendationGenerationSchema: EnumSchema<XAmzTargetListSavingsPlansPurchaseRecommendationGeneration> =
  s.enumOf<XAmzTargetListSavingsPlansPurchaseRecommendationGeneration>(
    XAmzTargetListSavingsPlansPurchaseRecommendationGeneration,
  );
