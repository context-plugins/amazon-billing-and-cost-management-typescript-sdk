import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costOptimizationHubTimePeriodSchema,
  type CostOptimizationHubTimePeriod,
} from "./cost-optimization-hub-time-period.js";
import {
  granularityListEfficiencyMetricsRequestSchema,
  type GranularityListEfficiencyMetricsRequest,
} from "./granularity-list-efficiency-metrics-request.js";
import { orderBySchema, type OrderBy } from "./order-by.js";

export type ListEfficiencyMetricsRequest = {
  /**
   * The dimension by which to group the cost efficiency metrics. Valid values include account ID,
   * Amazon Web Services Region. When no grouping is specified, metrics are aggregated across all
   * resources in the specified time period.
   */
  groupBy?: string;
  /**
   * The time granularity for the cost efficiency metrics. Specify Daily for metrics aggregated by
   * day, or Monthly for metrics aggregated by month.
   */
  granularity: GranularityListEfficiencyMetricsRequest;
  timePeriod: CostOptimizationHubTimePeriod;
  /**
   * The maximum number of groups to return in the response. Valid values range from 0 to 1000. Use
   * in conjunction with nextToken to paginate through results when the total number of groups
   * exceeds this limit.
   */
  maxResults?: number;
  orderBy?: OrderBy;
  /**
   * The token to retrieve the next page of results. This value is returned in the response when the
   * number of groups exceeds the specified maxResults value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEfficiencyMetricsRequestSchema: Schema<ListEfficiencyMetricsRequest> =
  s.object<ListEfficiencyMetricsRequest>(
    {
      groupBy: s.optional(s.string()),
      granularity: granularityListEfficiencyMetricsRequestSchema,
      timePeriod: costOptimizationHubTimePeriodSchema,
      maxResults: s.optional(s.int()),
      orderBy: s.optional(s.lazy(() => orderBySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
