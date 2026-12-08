import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The granularity of the Amazon Web Services utillization data for your Savings Plans. The
 * GetSavingsPlansUtilization operation supports only DAILY and MONTHLY granularities.
 */
export const GranularityGetSavingsPlansUtilizationRequest = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Hourly: "HOURLY",
} as const;
export type GranularityGetSavingsPlansUtilizationRequest =
  | (typeof GranularityGetSavingsPlansUtilizationRequest)[keyof typeof GranularityGetSavingsPlansUtilizationRequest]
  | (string & {});

export const granularityGetSavingsPlansUtilizationRequestSchema: EnumSchema<GranularityGetSavingsPlansUtilizationRequest> =
  s.enumOf<GranularityGetSavingsPlansUtilizationRequest>(GranularityGetSavingsPlansUtilizationRequest);
