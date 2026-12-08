import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillingViews = {
  AwsBillingListBillingViews: "AWSBilling.ListBillingViews",
} as const;
export type XAmzTargetListBillingViews =
  | (typeof XAmzTargetListBillingViews)[keyof typeof XAmzTargetListBillingViews]
  | (string & {});

export const xAmzTargetListBillingViewsSchema: EnumSchema<XAmzTargetListBillingViews> =
  s.enumOf<XAmzTargetListBillingViews>(XAmzTargetListBillingViews);
