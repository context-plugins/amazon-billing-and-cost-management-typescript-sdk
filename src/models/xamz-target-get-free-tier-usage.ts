import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetFreeTierUsage = {
  AwsFreeTierServiceGetFreeTierUsage: "AWSFreeTierService.GetFreeTierUsage",
} as const;
export type XAmzTargetGetFreeTierUsage =
  | (typeof XAmzTargetGetFreeTierUsage)[keyof typeof XAmzTargetGetFreeTierUsage]
  | (string & {});

export const xAmzTargetGetFreeTierUsageSchema: EnumSchema<XAmzTargetGetFreeTierUsage> =
  s.enumOf<XAmzTargetGetFreeTierUsage>(XAmzTargetGetFreeTierUsage);
