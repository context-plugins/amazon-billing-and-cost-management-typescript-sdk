import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSavingsPlansPurchaseRecommendation = {
  AwsInsightsIndexServiceGetSavingsPlansPurchaseRecommendation:
    "AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation",
} as const;
export type XAmzTargetGetSavingsPlansPurchaseRecommendation =
  | (typeof XAmzTargetGetSavingsPlansPurchaseRecommendation)[keyof typeof XAmzTargetGetSavingsPlansPurchaseRecommendation]
  | (string & {});

export const xAmzTargetGetSavingsPlansPurchaseRecommendationSchema: EnumSchema<XAmzTargetGetSavingsPlansPurchaseRecommendation> =
  s.enumOf<XAmzTargetGetSavingsPlansPurchaseRecommendation>(XAmzTargetGetSavingsPlansPurchaseRecommendation);
