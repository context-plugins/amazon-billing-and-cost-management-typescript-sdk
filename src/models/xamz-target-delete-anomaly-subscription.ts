import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAnomalySubscription = {
  AwsInsightsIndexServiceDeleteAnomalySubscription: "AWSInsightsIndexService.DeleteAnomalySubscription",
} as const;
export type XAmzTargetDeleteAnomalySubscription =
  | (typeof XAmzTargetDeleteAnomalySubscription)[keyof typeof XAmzTargetDeleteAnomalySubscription]
  | (string & {});

export const xAmzTargetDeleteAnomalySubscriptionSchema: EnumSchema<XAmzTargetDeleteAnomalySubscription> =
  s.enumOf<XAmzTargetDeleteAnomalySubscription>(XAmzTargetDeleteAnomalySubscription);
