import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MetricAwsCostExplorerServiceDashboardApi = {
  AmortizedCost: "AmortizedCost",
  BlendedCost: "BlendedCost",
  NetAmortizedCost: "NetAmortizedCost",
  NetUnblendedCost: "NetUnblendedCost",
  NormalizedUsageAmount: "NormalizedUsageAmount",
  UnblendedCost: "UnblendedCost",
  UsageQuantity: "UsageQuantity",
  SpendCoveredBySavingsPlans: "SpendCoveredBySavingsPlans",
  Hour: "Hour",
  Unit: "Unit",
  Cost: "Cost",
} as const;
export type MetricAwsCostExplorerServiceDashboardApi =
  | (typeof MetricAwsCostExplorerServiceDashboardApi)[keyof typeof MetricAwsCostExplorerServiceDashboardApi]
  | (string & {});

export const metricAwsCostExplorerServiceDashboardApiSchema: EnumSchema<MetricAwsCostExplorerServiceDashboardApi> =
  s.enumOf<MetricAwsCostExplorerServiceDashboardApi>(MetricAwsCostExplorerServiceDashboardApi);
