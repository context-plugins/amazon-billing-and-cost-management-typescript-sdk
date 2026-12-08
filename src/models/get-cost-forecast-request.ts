import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  granularityAwsCostExplorerServiceForecastingApiSchema,
  type GranularityAwsCostExplorerServiceForecastingApi,
} from "./granularity-aws-cost-explorer-service-forecasting-api.js";
import {
  metricAwsCostExplorerServiceForecastingApiSchema,
  type MetricAwsCostExplorerServiceForecastingApi,
} from "./metric-aws-cost-explorer-service-forecasting-api.js";

export type GetCostForecastRequest = {
  timePeriod: DateInterval;
  /**
   * Which metric Cost Explorer uses to create your forecast. For more information about blended and
   * unblended rates, see Why does the "blended" annotation appear on some line items in my bill?.
   * Valid values for a GetCostForecast call are the following: AMORTIZED_COST BLENDED_COST
   * NET_AMORTIZED_COST NET_UNBLENDED_COST UNBLENDED_COST
   */
  metric: MetricAwsCostExplorerServiceForecastingApi;
  /**
   * How granular you want the forecast to be. You can get 3 months of DAILY forecasts or 18 months
   * of MONTHLY forecasts. The GetCostForecast operation supports only DAILY and MONTHLY
   * granularities.
   */
  granularity: GranularityAwsCostExplorerServiceForecastingApi;
  filter?: Expression;
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a specific billing view. The ARN is
   * used to specify which particular billing view you want to interact with or retrieve information
   * from when making API calls related to Amazon Web Services Billing and Cost Management features.
   * The BillingViewArn can be retrieved by calling the ListBillingViews API.
   */
  billingViewArn?: string;
  /**
   * Cost Explorer always returns the mean forecast as a single point. You can request a prediction
   * interval around the mean by specifying a confidence level. The higher the confidence level, the
   * more confident Cost Explorer is about the actual value falling in the prediction interval.
   * Higher confidence levels result in wider prediction intervals.
   */
  predictionIntervalLevel?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostForecastRequestSchema: Schema<GetCostForecastRequest> = s.object<GetCostForecastRequest>(
  {
    timePeriod: dateIntervalSchema,
    metric: metricAwsCostExplorerServiceForecastingApiSchema,
    granularity: granularityAwsCostExplorerServiceForecastingApiSchema,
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
