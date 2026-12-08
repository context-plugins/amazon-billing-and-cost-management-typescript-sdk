import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";

export type ForecastResult = {
  timePeriod?: DateInterval;
  /** The mean value of the forecast. */
  meanValue?: string;
  /** The lower limit for the prediction interval. */
  predictionIntervalLowerBound?: string;
  /** The upper limit for the prediction interval. */
  predictionIntervalUpperBound?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const forecastResultSchema: Schema<ForecastResult> = s.object<ForecastResult>(
  {
    timePeriod: s.optional(s.lazy(() => dateIntervalSchema)),
    meanValue: s.optional(s.string()),
    predictionIntervalLowerBound: s.optional(s.string()),
    predictionIntervalUpperBound: s.optional(s.string()),
    _keysMap: {
      timePeriod: "TimePeriod",
      meanValue: "MeanValue",
      predictionIntervalLowerBound: "PredictionIntervalLowerBound",
      predictionIntervalUpperBound: "PredictionIntervalUpperBound",
    },
  },
  { additionalProperties: s.json() },
);
