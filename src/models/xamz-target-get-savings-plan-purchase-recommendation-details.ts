import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSavingsPlanPurchaseRecommendationDetails = {
  AwsInsightsIndexServiceGetSavingsPlanPurchaseRecommendationDetails:
    "AWSInsightsIndexService.GetSavingsPlanPurchaseRecommendationDetails",
} as const;
export type XAmzTargetGetSavingsPlanPurchaseRecommendationDetails =
  | (typeof XAmzTargetGetSavingsPlanPurchaseRecommendationDetails)[keyof typeof XAmzTargetGetSavingsPlanPurchaseRecommendationDetails]
  | (string & {});

export const xAmzTargetGetSavingsPlanPurchaseRecommendationDetailsSchema: EnumSchema<XAmzTargetGetSavingsPlanPurchaseRecommendationDetails> =
  s.enumOf<XAmzTargetGetSavingsPlanPurchaseRecommendationDetails>(
    XAmzTargetGetSavingsPlanPurchaseRecommendationDetails,
  );
