import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillEstimateLineItems = {
  AwsbcmPricingCalculatorListBillEstimateLineItems: "AWSBCMPricingCalculator.ListBillEstimateLineItems",
} as const;
export type XAmzTargetListBillEstimateLineItems =
  | (typeof XAmzTargetListBillEstimateLineItems)[keyof typeof XAmzTargetListBillEstimateLineItems]
  | (string & {});

export const xAmzTargetListBillEstimateLineItemsSchema: EnumSchema<XAmzTargetListBillEstimateLineItems> =
  s.enumOf<XAmzTargetListBillEstimateLineItems>(XAmzTargetListBillEstimateLineItems);
