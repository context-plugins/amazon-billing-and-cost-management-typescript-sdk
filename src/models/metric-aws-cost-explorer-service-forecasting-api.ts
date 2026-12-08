import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Which metric Cost Explorer uses to create your forecast. For more information about blended and
 * unblended rates, see Why does the "blended" annotation appear on some line items in my bill?.
 * Valid values for a GetCostForecast call are the following: AMORTIZED_COST BLENDED_COST
 * NET_AMORTIZED_COST NET_UNBLENDED_COST UNBLENDED_COST
 */
export const MetricAwsCostExplorerServiceForecastingApi = {
  BlendedCost: "BLENDED_COST",
  UnblendedCost: "UNBLENDED_COST",
  AmortizedCost: "AMORTIZED_COST",
  NetUnblendedCost: "NET_UNBLENDED_COST",
  NetAmortizedCost: "NET_AMORTIZED_COST",
  UsageQuantity: "USAGE_QUANTITY",
  NormalizedUsageAmount: "NORMALIZED_USAGE_AMOUNT",
} as const;
export type MetricAwsCostExplorerServiceForecastingApi =
  | (typeof MetricAwsCostExplorerServiceForecastingApi)[keyof typeof MetricAwsCostExplorerServiceForecastingApi]
  | (string & {});

export const metricAwsCostExplorerServiceForecastingApiSchema: EnumSchema<MetricAwsCostExplorerServiceForecastingApi> =
  s.enumOf<MetricAwsCostExplorerServiceForecastingApi>(MetricAwsCostExplorerServiceForecastingApi);
