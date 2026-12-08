import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetApproximateUsageRecords = {
  AwsInsightsIndexServiceGetApproximateUsageRecords: "AWSInsightsIndexService.GetApproximateUsageRecords",
} as const;
export type XAmzTargetGetApproximateUsageRecords =
  | (typeof XAmzTargetGetApproximateUsageRecords)[keyof typeof XAmzTargetGetApproximateUsageRecords]
  | (string & {});

export const xAmzTargetGetApproximateUsageRecordsSchema: EnumSchema<XAmzTargetGetApproximateUsageRecords> =
  s.enumOf<XAmzTargetGetApproximateUsageRecords>(XAmzTargetGetApproximateUsageRecords);
