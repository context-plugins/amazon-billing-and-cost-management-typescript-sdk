import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SummaryMetricsResult = {
  /**
   * The savings percentage based on your Amazon Web Services spend over the past 30 days. Savings
   * percentage is only supported when filtering by Region, account ID, or tags.
   */
  savingsPercentage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryMetricsResultSchema: Schema<SummaryMetricsResult> = s.object<SummaryMetricsResult>(
  {
    savingsPercentage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
