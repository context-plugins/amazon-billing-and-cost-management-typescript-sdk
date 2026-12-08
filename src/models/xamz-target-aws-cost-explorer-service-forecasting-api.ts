import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceForecastingApi = {
  AwsInsightsIndexServiceGetCostForecast: "AWSInsightsIndexService.GetCostForecast",
} as const;
export type XAmzTargetAwsCostExplorerServiceForecastingApi =
  | (typeof XAmzTargetAwsCostExplorerServiceForecastingApi)[keyof typeof XAmzTargetAwsCostExplorerServiceForecastingApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceForecastingApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceForecastingApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceForecastingApi>(XAmzTargetAwsCostExplorerServiceForecastingApi);
