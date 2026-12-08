import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBillingView = {
  AwsBillingGetBillingView: "AWSBilling.GetBillingView",
} as const;
export type XAmzTargetGetBillingView =
  | (typeof XAmzTargetGetBillingView)[keyof typeof XAmzTargetGetBillingView]
  | (string & {});

export const xAmzTargetGetBillingViewSchema: EnumSchema<XAmzTargetGetBillingView> =
  s.enumOf<XAmzTargetGetBillingView>(XAmzTargetGetBillingView);
