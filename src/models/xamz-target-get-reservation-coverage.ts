import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetReservationCoverage = {
  AwsInsightsIndexServiceGetReservationCoverage: "AWSInsightsIndexService.GetReservationCoverage",
} as const;
export type XAmzTargetGetReservationCoverage =
  | (typeof XAmzTargetGetReservationCoverage)[keyof typeof XAmzTargetGetReservationCoverage]
  | (string & {});

export const xAmzTargetGetReservationCoverageSchema: EnumSchema<XAmzTargetGetReservationCoverage> =
  s.enumOf<XAmzTargetGetReservationCoverage>(XAmzTargetGetReservationCoverage);
