import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MetricListRecommendationSummariesRequest = {
  SavingsPercentage: "SavingsPercentage",
} as const;
export type MetricListRecommendationSummariesRequest =
  | (typeof MetricListRecommendationSummariesRequest)[keyof typeof MetricListRecommendationSummariesRequest]
  | (string & {});

export const metricListRecommendationSummariesRequestSchema: EnumSchema<MetricListRecommendationSummariesRequest> =
  s.enumOf<MetricListRecommendationSummariesRequest>(MetricListRecommendationSummariesRequest);
