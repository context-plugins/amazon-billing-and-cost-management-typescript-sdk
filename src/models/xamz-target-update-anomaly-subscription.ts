import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAnomalySubscription = {
  AwsInsightsIndexServiceUpdateAnomalySubscription: "AWSInsightsIndexService.UpdateAnomalySubscription",
} as const;
export type XAmzTargetUpdateAnomalySubscription =
  | (typeof XAmzTargetUpdateAnomalySubscription)[keyof typeof XAmzTargetUpdateAnomalySubscription]
  | (string & {});

export const xAmzTargetUpdateAnomalySubscriptionSchema: EnumSchema<XAmzTargetUpdateAnomalySubscription> =
  s.enumOf<XAmzTargetUpdateAnomalySubscription>(XAmzTargetUpdateAnomalySubscription);
