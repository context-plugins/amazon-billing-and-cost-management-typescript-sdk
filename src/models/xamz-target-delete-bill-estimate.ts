import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBillEstimate = {
  AwsbcmPricingCalculatorDeleteBillEstimate: "AWSBCMPricingCalculator.DeleteBillEstimate",
} as const;
export type XAmzTargetDeleteBillEstimate =
  | (typeof XAmzTargetDeleteBillEstimate)[keyof typeof XAmzTargetDeleteBillEstimate]
  | (string & {});

export const xAmzTargetDeleteBillEstimateSchema: EnumSchema<XAmzTargetDeleteBillEstimate> =
  s.enumOf<XAmzTargetDeleteBillEstimate>(XAmzTargetDeleteBillEstimate);
