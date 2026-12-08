import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDimensionValues = {
  AwsInsightsIndexServiceGetDimensionValues: "AWSInsightsIndexService.GetDimensionValues",
} as const;
export type XAmzTargetGetDimensionValues =
  | (typeof XAmzTargetGetDimensionValues)[keyof typeof XAmzTargetGetDimensionValues]
  | (string & {});

export const xAmzTargetGetDimensionValuesSchema: EnumSchema<XAmzTargetGetDimensionValues> =
  s.enumOf<XAmzTargetGetDimensionValues>(XAmzTargetGetDimensionValues);
