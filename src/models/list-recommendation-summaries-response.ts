import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationSummarySchema, type RecommendationSummary } from "./recommendation-summary.js";
import { summaryMetricsResultSchema, type SummaryMetricsResult } from "./summary-metrics-result.js";

export type ListRecommendationSummariesResponse = {
  /** The total overall savings for the aggregated view. */
  estimatedTotalDedupedSavings?: number;
  /** A list of all savings recommendations. */
  items?: RecommendationSummary[];
  /** The dimension used to group the recommendations by. */
  groupBy?: string;
  /** The currency code used for the recommendation. */
  currencyCode?: string;
  metrics?: SummaryMetricsResult;
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendationSummariesResponseSchema: Schema<ListRecommendationSummariesResponse> =
  s.object<ListRecommendationSummariesResponse>(
    {
      estimatedTotalDedupedSavings: s.optional(s.float64()),
      items: s.optional(s.array(s.lazy(() => recommendationSummarySchema))),
      groupBy: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      metrics: s.optional(s.lazy(() => summaryMetricsResultSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
