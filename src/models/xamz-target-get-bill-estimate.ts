import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBillEstimate = {
  AwsbcmPricingCalculatorGetBillEstimate: "AWSBCMPricingCalculator.GetBillEstimate",
} as const;
export type XAmzTargetGetBillEstimate =
  | (typeof XAmzTargetGetBillEstimate)[keyof typeof XAmzTargetGetBillEstimate]
  | (string & {});

export const xAmzTargetGetBillEstimateSchema: EnumSchema<XAmzTargetGetBillEstimate> =
  s.enumOf<XAmzTargetGetBillEstimate>(XAmzTargetGetBillEstimate);
