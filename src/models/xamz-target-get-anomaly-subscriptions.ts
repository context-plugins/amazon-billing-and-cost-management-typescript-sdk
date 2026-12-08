import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAnomalySubscriptions = {
  AwsInsightsIndexServiceGetAnomalySubscriptions: "AWSInsightsIndexService.GetAnomalySubscriptions",
} as const;
export type XAmzTargetGetAnomalySubscriptions =
  | (typeof XAmzTargetGetAnomalySubscriptions)[keyof typeof XAmzTargetGetAnomalySubscriptions]
  | (string & {});

export const xAmzTargetGetAnomalySubscriptionsSchema: EnumSchema<XAmzTargetGetAnomalySubscriptions> =
  s.enumOf<XAmzTargetGetAnomalySubscriptions>(XAmzTargetGetAnomalySubscriptions);
