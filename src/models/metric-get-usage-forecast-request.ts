import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Which metric Cost Explorer uses to create your forecast. Valid values for a GetUsageForecast call
 * are the following: USAGE_QUANTITY NORMALIZED_USAGE_AMOUNT
 */
export const MetricGetUsageForecastRequest = {
  BlendedCost: "BLENDED_COST",
  UnblendedCost: "UNBLENDED_COST",
  AmortizedCost: "AMORTIZED_COST",
  NetUnblendedCost: "NET_UNBLENDED_COST",
  NetAmortizedCost: "NET_AMORTIZED_COST",
  UsageQuantity: "USAGE_QUANTITY",
  NormalizedUsageAmount: "NORMALIZED_USAGE_AMOUNT",
} as const;
export type MetricGetUsageForecastRequest =
  | (typeof MetricGetUsageForecastRequest)[keyof typeof MetricGetUsageForecastRequest]
  | (string & {});

export const metricGetUsageForecastRequestSchema: EnumSchema<MetricGetUsageForecastRequest> =
  s.enumOf<MetricGetUsageForecastRequest>(MetricGetUsageForecastRequest);
