import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bcmDashboardsExpressionSchema, type BcmDashboardsExpression } from "./bcm-dashboards-expression.js";
import {
  bcmDashboardsGroupDefinitionSchema,
  type BcmDashboardsGroupDefinition,
} from "./bcm-dashboards-group-definition.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import {
  granularityAwsCostExplorerServiceDashboardApiSchema,
  type GranularityAwsCostExplorerServiceDashboardApi,
} from "./granularity-aws-cost-explorer-service-dashboard-api.js";
import {
  metricAwsCostExplorerServiceDashboardApiSchema,
  type MetricAwsCostExplorerServiceDashboardApi,
} from "./metric-aws-cost-explorer-service-dashboard-api.js";

export type CostAndUsageQuery = {
  /**
   * The specific cost and usage metrics to retrieve. Valid values for CostAndUsageQuery metrics are
   * AmortizedCost, BlendedCost, NetAmortizedCost, NetUnblendedCost, NormalizedUsageAmount,
   * UnblendedCost, and UsageQuantity.
   */
  metrics: MetricAwsCostExplorerServiceDashboardApi[];
  timeRange: DateTimeRange;
  /** The granularity of the retrieved data: HOURLY, DAILY, or MONTHLY. */
  granularity: GranularityAwsCostExplorerServiceDashboardApi;
  /** Specifies how to group the retrieved data, such as by SERVICE, ACCOUNT, or TAG. */
  groupBy?: BcmDashboardsGroupDefinition[];
  filter?: BcmDashboardsExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costAndUsageQuerySchema: Schema<CostAndUsageQuery> = s.object<CostAndUsageQuery>(
  {
    metrics: s.array(s.lazy(() => metricAwsCostExplorerServiceDashboardApiSchema)),
    timeRange: dateTimeRangeSchema,
    granularity: granularityAwsCostExplorerServiceDashboardApiSchema,
    groupBy: s.optional(s.array(s.lazy(() => bcmDashboardsGroupDefinitionSchema))),
    filter: s.optional(s.lazy(() => bcmDashboardsExpressionSchema)),
  },
  { additionalProperties: s.json() },
);
