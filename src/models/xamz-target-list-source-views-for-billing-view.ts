import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSourceViewsForBillingView = {
  AwsBillingListSourceViewsForBillingView: "AWSBilling.ListSourceViewsForBillingView",
} as const;
export type XAmzTargetListSourceViewsForBillingView =
  | (typeof XAmzTargetListSourceViewsForBillingView)[keyof typeof XAmzTargetListSourceViewsForBillingView]
  | (string & {});

export const xAmzTargetListSourceViewsForBillingViewSchema: EnumSchema<XAmzTargetListSourceViewsForBillingView> =
  s.enumOf<XAmzTargetListSourceViewsForBillingView>(XAmzTargetListSourceViewsForBillingView);
