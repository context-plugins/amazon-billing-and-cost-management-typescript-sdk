import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateBillingView = {
  AwsBillingUpdateBillingView: "AWSBilling.UpdateBillingView",
} as const;
export type XAmzTargetUpdateBillingView =
  | (typeof XAmzTargetUpdateBillingView)[keyof typeof XAmzTargetUpdateBillingView]
  | (string & {});

export const xAmzTargetUpdateBillingViewSchema: EnumSchema<XAmzTargetUpdateBillingView> =
  s.enumOf<XAmzTargetUpdateBillingView>(XAmzTargetUpdateBillingView);
