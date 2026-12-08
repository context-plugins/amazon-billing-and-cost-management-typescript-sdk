import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEnrollmentStatuses = {
  CostOptimizationHubServiceListEnrollmentStatuses: "CostOptimizationHubService.ListEnrollmentStatuses",
} as const;
export type XAmzTargetListEnrollmentStatuses =
  | (typeof XAmzTargetListEnrollmentStatuses)[keyof typeof XAmzTargetListEnrollmentStatuses]
  | (string & {});

export const xAmzTargetListEnrollmentStatusesSchema: EnumSchema<XAmzTargetListEnrollmentStatuses> =
  s.enumOf<XAmzTargetListEnrollmentStatuses>(XAmzTargetListEnrollmentStatuses);
