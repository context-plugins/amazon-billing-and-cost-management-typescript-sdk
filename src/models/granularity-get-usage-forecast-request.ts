import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How granular you want the forecast to be. You can get 3 months of DAILY forecasts or 18 months of
 * MONTHLY forecasts. The GetUsageForecast operation supports only DAILY and MONTHLY granularities.
 */
export const GranularityGetUsageForecastRequest = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Hourly: "HOURLY",
} as const;
export type GranularityGetUsageForecastRequest =
  | (typeof GranularityGetUsageForecastRequest)[keyof typeof GranularityGetUsageForecastRequest]
  | (string & {});

export const granularityGetUsageForecastRequestSchema: EnumSchema<GranularityGetUsageForecastRequest> =
  s.enumOf<GranularityGetUsageForecastRequest>(GranularityGetUsageForecastRequest);
