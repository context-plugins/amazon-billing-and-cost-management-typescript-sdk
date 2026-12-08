import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAccountPlanState = {
  AwsFreeTierServiceGetAccountPlanState: "AWSFreeTierService.GetAccountPlanState",
} as const;
export type XAmzTargetGetAccountPlanState =
  | (typeof XAmzTargetGetAccountPlanState)[keyof typeof XAmzTargetGetAccountPlanState]
  | (string & {});

export const xAmzTargetGetAccountPlanStateSchema: EnumSchema<XAmzTargetGetAccountPlanState> =
  s.enumOf<XAmzTargetGetAccountPlanState>(XAmzTargetGetAccountPlanState);
