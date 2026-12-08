import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If GroupBy is set, Granularity can't be set. If Granularity isn't set, the response object
 * doesn't include Granularity, either MONTHLY or DAILY. If both GroupBy and Granularity aren't set,
 * GetReservationUtilization defaults to DAILY. The GetReservationUtilization operation supports
 * only DAILY and MONTHLY granularities.
 */
export const GranularityGetReservationUtilizationRequest = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Hourly: "HOURLY",
} as const;
export type GranularityGetReservationUtilizationRequest =
  | (typeof GranularityGetReservationUtilizationRequest)[keyof typeof GranularityGetReservationUtilizationRequest]
  | (string & {});

export const granularityGetReservationUtilizationRequestSchema: EnumSchema<GranularityGetReservationUtilizationRequest> =
  s.enumOf<GranularityGetReservationUtilizationRequest>(GranularityGetReservationUtilizationRequest);
