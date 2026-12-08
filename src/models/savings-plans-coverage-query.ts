import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bcmDashboardsExpressionSchema, type BcmDashboardsExpression } from "./bcm-dashboards-expression.js";
import {
  bcmDashboardsGroupDefinitionSchema,
  type BcmDashboardsGroupDefinition,
} from "./bcm-dashboards-group-definition.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import {
  granularityVariantNcdnftSchema,
  type GranularityVariantNcdnft,
} from "./granularity-variant-ncdnft.js";
import {
  metricAwsCostExplorerServiceDashboardApiSchema,
  type MetricAwsCostExplorerServiceDashboardApi,
} from "./metric-aws-cost-explorer-service-dashboard-api.js";

export type SavingsPlansCoverageQuery = {
  timeRange: DateTimeRange;
  /**
   * The coverage metrics to include in the results. Valid value for SavingsPlansCoverageQuery
   * metrics is SpendCoveredBySavingsPlans.
   */
  metrics?: MetricAwsCostExplorerServiceDashboardApi[];
  /** The time granularity of the retrieved data: HOURLY, DAILY, or MONTHLY. */
  granularity?: GranularityVariantNcdnft;
  /**
   * Specifies how to group the Savings Plans coverage data, such as by service or instance family.
   */
  groupBy?: BcmDashboardsGroupDefinition[];
  filter?: BcmDashboardsExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansCoverageQuerySchema: Schema<SavingsPlansCoverageQuery> =
  s.object<SavingsPlansCoverageQuery>(
    {
      timeRange: dateTimeRangeSchema,
      metrics: s.optional(s.array(s.lazy(() => metricAwsCostExplorerServiceDashboardApiSchema))),
      granularity: s.optional(s.lazy(() => granularityVariantNcdnftSchema)),
      groupBy: s.optional(s.array(s.lazy(() => bcmDashboardsGroupDefinitionSchema))),
      filter: s.optional(s.lazy(() => bcmDashboardsExpressionSchema)),
    },
    { additionalProperties: s.json() },
  );
