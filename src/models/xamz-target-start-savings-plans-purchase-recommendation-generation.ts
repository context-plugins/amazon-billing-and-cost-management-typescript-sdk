import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration = {
  AwsInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration:
    "AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration",
} as const;
export type XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration =
  | (typeof XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration)[keyof typeof XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration]
  | (string & {});

export const xAmzTargetStartSavingsPlansPurchaseRecommendationGenerationSchema: EnumSchema<XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration> =
  s.enumOf<XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration>(
    XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration,
  );
