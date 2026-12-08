import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { forecastResultSchema, type ForecastResult } from "./forecast-result.js";
import { metricValueSchema, type MetricValue } from "./metric-value.js";

export type GetUsageForecastResponse = {
  total?: MetricValue;
  /**
   * The forecasts for your query, in order. For DAILY forecasts, this is a list of days. For
   * MONTHLY forecasts, this is a list of months.
   */
  forecastResultsByTime?: ForecastResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUsageForecastResponseSchema: Schema<GetUsageForecastResponse> =
  s.object<GetUsageForecastResponse>(
    {
      total: s.optional(s.lazy(() => metricValueSchema)),
      forecastResultsByTime: s.optional(s.array(s.lazy(() => forecastResultSchema))),
      _keysMap: {
        total: "Total",
        forecastResultsByTime: "ForecastResultsByTime",
      },
    },
    { additionalProperties: s.json() },
  );
