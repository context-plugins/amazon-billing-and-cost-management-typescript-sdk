import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpgradeAccountPlan = {
  AwsFreeTierServiceUpgradeAccountPlan: "AWSFreeTierService.UpgradeAccountPlan",
} as const;
export type XAmzTargetUpgradeAccountPlan =
  | (typeof XAmzTargetUpgradeAccountPlan)[keyof typeof XAmzTargetUpgradeAccountPlan]
  | (string & {});

export const xAmzTargetUpgradeAccountPlanSchema: EnumSchema<XAmzTargetUpgradeAccountPlan> =
  s.enumOf<XAmzTargetUpgradeAccountPlan>(XAmzTargetUpgradeAccountPlan);
