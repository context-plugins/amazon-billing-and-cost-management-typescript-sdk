import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAccountActivity = {
  AwsFreeTierServiceGetAccountActivity: "AWSFreeTierService.GetAccountActivity",
} as const;
export type XAmzTargetGetAccountActivity =
  | (typeof XAmzTargetGetAccountActivity)[keyof typeof XAmzTargetGetAccountActivity]
  | (string & {});

export const xAmzTargetGetAccountActivitySchema: EnumSchema<XAmzTargetGetAccountActivity> =
  s.enumOf<XAmzTargetGetAccountActivity>(XAmzTargetGetAccountActivity);
