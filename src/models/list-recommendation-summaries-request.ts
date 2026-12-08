import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  metricListRecommendationSummariesRequestSchema,
  type MetricListRecommendationSummariesRequest,
} from "./metric-list-recommendation-summaries-request.js";

export type ListRecommendationSummariesRequest = {
  filter?: Filter;
  /** The grouping of recommendations by a dimension. */
  groupBy: string;
  /** The maximum number of recommendations to be returned for the request. */
  maxResults?: number;
  /**
   * Additional metrics to be returned for the request. The only valid value is savingsPercentage.
   */
  metrics?: MetricListRecommendationSummariesRequest[];
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendationSummariesRequestSchema: Schema<ListRecommendationSummariesRequest> =
  s.object<ListRecommendationSummariesRequest>(
    {
      filter: s.optional(s.lazy(() => filterSchema)),
      groupBy: s.string(),
      maxResults: s.optional(s.int()),
      metrics: s.optional(s.array(s.lazy(() => metricListRecommendationSummariesRequestSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
