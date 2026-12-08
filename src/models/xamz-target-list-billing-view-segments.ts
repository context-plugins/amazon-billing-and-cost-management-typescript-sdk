import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillingViewSegments = {
  AwsBillingListBillingViewSegments: "AWSBilling.ListBillingViewSegments",
} as const;
export type XAmzTargetListBillingViewSegments =
  | (typeof XAmzTargetListBillingViewSegments)[keyof typeof XAmzTargetListBillingViewSegments]
  | (string & {});

export const xAmzTargetListBillingViewSegmentsSchema: EnumSchema<XAmzTargetListBillingViewSegments> =
  s.enumOf<XAmzTargetListBillingViewSegments>(XAmzTargetListBillingViewSegments);
