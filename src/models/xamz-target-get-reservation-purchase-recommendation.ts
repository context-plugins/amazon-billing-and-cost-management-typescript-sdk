import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetReservationPurchaseRecommendation = {
  AwsInsightsIndexServiceGetReservationPurchaseRecommendation:
    "AWSInsightsIndexService.GetReservationPurchaseRecommendation",
} as const;
export type XAmzTargetGetReservationPurchaseRecommendation =
  | (typeof XAmzTargetGetReservationPurchaseRecommendation)[keyof typeof XAmzTargetGetReservationPurchaseRecommendation]
  | (string & {});

export const xAmzTargetGetReservationPurchaseRecommendationSchema: EnumSchema<XAmzTargetGetReservationPurchaseRecommendation> =
  s.enumOf<XAmzTargetGetReservationPurchaseRecommendation>(XAmzTargetGetReservationPurchaseRecommendation);
