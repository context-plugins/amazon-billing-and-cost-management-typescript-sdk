import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetReservationUtilization = {
  AwsInsightsIndexServiceGetReservationUtilization: "AWSInsightsIndexService.GetReservationUtilization",
} as const;
export type XAmzTargetGetReservationUtilization =
  | (typeof XAmzTargetGetReservationUtilization)[keyof typeof XAmzTargetGetReservationUtilization]
  | (string & {});

export const xAmzTargetGetReservationUtilizationSchema: EnumSchema<XAmzTargetGetReservationUtilization> =
  s.enumOf<XAmzTargetGetReservationUtilization>(XAmzTargetGetReservationUtilization);
