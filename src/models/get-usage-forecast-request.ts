import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  granularityGetUsageForecastRequestSchema,
  type GranularityGetUsageForecastRequest,
} from "./granularity-get-usage-forecast-request.js";
import {
  metricGetUsageForecastRequestSchema,
  type MetricGetUsageForecastRequest,
} from "./metric-get-usage-forecast-request.js";

export type GetUsageForecastRequest = {
  timePeriod: DateInterval;
  /**
   * Which metric Cost Explorer uses to create your forecast. Valid values for a GetUsageForecast
   * call are the following: USAGE_QUANTITY NORMALIZED_USAGE_AMOUNT
   */
  metric: MetricGetUsageForecastRequest;
  /**
   * How granular you want the forecast to be. You can get 3 months of DAILY forecasts or 18 months
   * of MONTHLY forecasts. The GetUsageForecast operation supports only DAILY and MONTHLY
   * granularities.
   */
  granularity: GranularityGetUsageForecastRequest;
  filter?: Expression;
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a specific billing view. The ARN is
   * used to specify which particular billing view you want to interact with or retrieve information
   * from when making API calls related to Amazon Web Services Billing and Cost Management features.
   * The BillingViewArn can be retrieved by calling the ListBillingViews API.
   */
  billingViewArn?: string;
  /**
   * Amazon Web Services Cost Explorer always returns the mean forecast as a single point. You can
   * request a prediction interval around the mean by specifying a confidence level. The higher the
   * confidence level, the more confident Cost Explorer is about the actual value falling in the
   * prediction interval. Higher confidence levels result in wider prediction intervals.
   */
  predictionIntervalLevel?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUsageForecastRequestSchema: Schema<GetUsageForecastRequest> =
  s.object<GetUsageForecastRequest>(
    {
      timePeriod: dateIntervalSchema,
      metric: metricGetUsageForecastRequestSchema,
      granularity: granularityGetUsageForecastRequestSchema,
      filter: s.optional(s.lazy(() => expressionSchema)),
      billingViewArn: s.optional(s.string()),
      predictionIntervalLevel: s.optional(s.int()),
      _keysMap: {
        timePeriod: "TimePeriod",
        metric: "Metric",
        granularity: "Granularity",
        filter: "Filter",
        billingViewArn: "BillingViewArn",
        predictionIntervalLevel: "PredictionIntervalLevel",
      },
    },
    { additionalProperties: s.json() },
  );
