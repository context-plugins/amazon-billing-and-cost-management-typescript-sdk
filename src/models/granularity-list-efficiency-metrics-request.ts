import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The time granularity for the cost efficiency metrics. Specify Daily for metrics aggregated by
 * day, or Monthly for metrics aggregated by month.
 */
export const GranularityListEfficiencyMetricsRequest = {
  Daily: "Daily",
  Monthly: "Monthly",
} as const;
export type GranularityListEfficiencyMetricsRequest =
  | (typeof GranularityListEfficiencyMetricsRequest)[keyof typeof GranularityListEfficiencyMetricsRequest]
  | (string & {});

export const granularityListEfficiencyMetricsRequestSchema: EnumSchema<GranularityListEfficiencyMetricsRequest> =
  s.enumOf<GranularityListEfficiencyMetricsRequest>(GranularityListEfficiencyMetricsRequest);
