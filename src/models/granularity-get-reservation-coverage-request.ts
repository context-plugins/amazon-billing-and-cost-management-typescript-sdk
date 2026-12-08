import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The granularity of the Amazon Web Services cost data for the reservation. Valid values are
 * MONTHLY and DAILY. If GroupBy is set, Granularity can't be set. If Granularity isn't set, the
 * response object doesn't include Granularity, either MONTHLY or DAILY. The GetReservationCoverage
 * operation supports only DAILY and MONTHLY granularities.
 */
export const GranularityGetReservationCoverageRequest = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Hourly: "HOURLY",
} as const;
export type GranularityGetReservationCoverageRequest =
  | (typeof GranularityGetReservationCoverageRequest)[keyof typeof GranularityGetReservationCoverageRequest]
  | (string & {});

export const granularityGetReservationCoverageRequestSchema: EnumSchema<GranularityGetReservationCoverageRequest> =
  s.enumOf<GranularityGetReservationCoverageRequest>(GranularityGetReservationCoverageRequest);
