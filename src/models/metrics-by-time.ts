import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricsByTime = {
  /**
   * The efficiency score for this time period. The score represents a measure of how effectively
   * the cloud resources are being optimized, with higher scores indicating better optimization
   * performance.
   */
  score?: number;
  /**
   * The estimated savings amount for this time period, representing the potential cost reduction
   * achieved through optimization recommendations.
   */
  savings?: number;
  /** The total spending amount for this time period. */
  spend?: number;
  /**
   * The timestamp for this data point. The format depends on the granularity: YYYY-MM-DD for daily
   * metrics, or YYYY-MM for monthly metrics.
   */
  timestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsByTimeSchema: Schema<MetricsByTime> = s.object<MetricsByTime>(
  {
    score: s.optional(s.float64()),
    savings: s.optional(s.float64()),
    spend: s.optional(s.float64()),
    timestamp: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
