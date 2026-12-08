import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetResourcePolicy = {
  AwsBillingGetResourcePolicy: "AWSBilling.GetResourcePolicy",
} as const;
export type XAmzTargetGetResourcePolicy =
  | (typeof XAmzTargetGetResourcePolicy)[keyof typeof XAmzTargetGetResourcePolicy]
  | (string & {});

export const xAmzTargetGetResourcePolicySchema: EnumSchema<XAmzTargetGetResourcePolicy> =
  s.enumOf<XAmzTargetGetResourcePolicy>(XAmzTargetGetResourcePolicy);
