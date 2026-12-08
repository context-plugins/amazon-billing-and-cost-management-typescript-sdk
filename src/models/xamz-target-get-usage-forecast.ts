import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUsageForecast = {
  AwsInsightsIndexServiceGetUsageForecast: "AWSInsightsIndexService.GetUsageForecast",
} as const;
export type XAmzTargetGetUsageForecast =
  | (typeof XAmzTargetGetUsageForecast)[keyof typeof XAmzTargetGetUsageForecast]
  | (string & {});

export const xAmzTargetGetUsageForecastSchema: EnumSchema<XAmzTargetGetUsageForecast> =
  s.enumOf<XAmzTargetGetUsageForecast>(XAmzTargetGetUsageForecast);
