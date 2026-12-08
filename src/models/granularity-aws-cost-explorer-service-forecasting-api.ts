import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How granular you want the forecast to be. You can get 3 months of DAILY forecasts or 18 months of
 * MONTHLY forecasts. The GetCostForecast operation supports only DAILY and MONTHLY granularities.
 */
export const GranularityAwsCostExplorerServiceForecastingApi = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Hourly: "HOURLY",
} as const;
export type GranularityAwsCostExplorerServiceForecastingApi =
  | (typeof GranularityAwsCostExplorerServiceForecastingApi)[keyof typeof GranularityAwsCostExplorerServiceForecastingApi]
  | (string & {});

export const granularityAwsCostExplorerServiceForecastingApiSchema: EnumSchema<GranularityAwsCostExplorerServiceForecastingApi> =
  s.enumOf<GranularityAwsCostExplorerServiceForecastingApi>(GranularityAwsCostExplorerServiceForecastingApi);
