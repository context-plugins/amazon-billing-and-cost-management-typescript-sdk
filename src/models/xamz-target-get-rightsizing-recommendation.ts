import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRightsizingRecommendation = {
  AwsInsightsIndexServiceGetRightsizingRecommendation: "AWSInsightsIndexService.GetRightsizingRecommendation",
} as const;
export type XAmzTargetGetRightsizingRecommendation =
  | (typeof XAmzTargetGetRightsizingRecommendation)[keyof typeof XAmzTargetGetRightsizingRecommendation]
  | (string & {});

export const xAmzTargetGetRightsizingRecommendationSchema: EnumSchema<XAmzTargetGetRightsizingRecommendation> =
  s.enumOf<XAmzTargetGetRightsizingRecommendation>(XAmzTargetGetRightsizingRecommendation);
