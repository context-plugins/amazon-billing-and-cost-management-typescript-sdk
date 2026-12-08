import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendationSummary = {
  /** The grouping of recommendations. */
  group?: string;
  /** The estimated total savings resulting from modifications, on a monthly basis. */
  estimatedMonthlySavings?: number;
  /** The total number of instance recommendations. */
  recommendationCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSummarySchema: Schema<RecommendationSummary> = s.object<RecommendationSummary>(
  {
    group: s.optional(s.string()),
    estimatedMonthlySavings: s.optional(s.float64()),
    recommendationCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
