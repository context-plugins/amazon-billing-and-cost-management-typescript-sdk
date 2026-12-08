import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccountActivities = {
  AwsFreeTierServiceListAccountActivities: "AWSFreeTierService.ListAccountActivities",
} as const;
export type XAmzTargetListAccountActivities =
  | (typeof XAmzTargetListAccountActivities)[keyof typeof XAmzTargetListAccountActivities]
  | (string & {});

export const xAmzTargetListAccountActivitiesSchema: EnumSchema<XAmzTargetListAccountActivities> =
  s.enumOf<XAmzTargetListAccountActivities>(XAmzTargetListAccountActivities);
