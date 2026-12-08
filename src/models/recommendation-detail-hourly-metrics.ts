import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendationDetailHourlyMetrics = {
  startTime?: string;
  /**
   * The remaining On-Demand cost estimated to not be covered by the recommended Savings Plan, over
   * the length of the lookback period.
   */
  estimatedOnDemandCost?: string;
  /** The current amount of Savings Plans eligible usage that the Savings Plan covered. */
  currentCoverage?: string;
  /** The estimated coverage amount based on the recommended Savings Plan. */
  estimatedCoverage?: string;
  /** The estimated utilization for the recommended Savings Plan. */
  estimatedNewCommitmentUtilization?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationDetailHourlyMetricsSchema: Schema<RecommendationDetailHourlyMetrics> =
  s.object<RecommendationDetailHourlyMetrics>(
    {
      startTime: s.optional(s.string()),
      estimatedOnDemandCost: s.optional(s.string()),
      currentCoverage: s.optional(s.string()),
      estimatedCoverage: s.optional(s.string()),
      estimatedNewCommitmentUtilization: s.optional(s.string()),
      _keysMap: {
        startTime: "StartTime",
        estimatedOnDemandCost: "EstimatedOnDemandCost",
        currentCoverage: "CurrentCoverage",
        estimatedCoverage: "EstimatedCoverage",
        estimatedNewCommitmentUtilization: "EstimatedNewCommitmentUtilization",
      },
    },
    { additionalProperties: s.json() },
  );
