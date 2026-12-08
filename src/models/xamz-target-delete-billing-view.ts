import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBillingView = {
  AwsBillingDeleteBillingView: "AWSBilling.DeleteBillingView",
} as const;
export type XAmzTargetDeleteBillingView =
  | (typeof XAmzTargetDeleteBillingView)[keyof typeof XAmzTargetDeleteBillingView]
  | (string & {});

export const xAmzTargetDeleteBillingViewSchema: EnumSchema<XAmzTargetDeleteBillingView> =
  s.enumOf<XAmzTargetDeleteBillingView>(XAmzTargetDeleteBillingView);
