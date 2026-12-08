import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateAnomalySubscription = {
  AwsInsightsIndexServiceCreateAnomalySubscription: "AWSInsightsIndexService.CreateAnomalySubscription",
} as const;
export type XAmzTargetCreateAnomalySubscription =
  | (typeof XAmzTargetCreateAnomalySubscription)[keyof typeof XAmzTargetCreateAnomalySubscription]
  | (string & {});

export const xAmzTargetCreateAnomalySubscriptionSchema: EnumSchema<XAmzTargetCreateAnomalySubscription> =
  s.enumOf<XAmzTargetCreateAnomalySubscription>(XAmzTargetCreateAnomalySubscription);
