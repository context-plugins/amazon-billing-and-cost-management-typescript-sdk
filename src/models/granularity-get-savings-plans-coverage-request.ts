import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The granularity of the Amazon Web Services cost data for your Savings Plans. Granularity can't be
 * set if GroupBy is set. The GetSavingsPlansCoverage operation supports only DAILY and MONTHLY
 * granularities.
 */
export const GranularityGetSavingsPlansCoverageRequest = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Hourly: "HOURLY",
} as const;
export type GranularityGetSavingsPlansCoverageRequest =
  | (typeof GranularityGetSavingsPlansCoverageRequest)[keyof typeof GranularityGetSavingsPlansCoverageRequest]
  | (string & {});

export const granularityGetSavingsPlansCoverageRequestSchema: EnumSchema<GranularityGetSavingsPlansCoverageRequest> =
  s.enumOf<GranularityGetSavingsPlansCoverageRequest>(GranularityGetSavingsPlansCoverageRequest);
