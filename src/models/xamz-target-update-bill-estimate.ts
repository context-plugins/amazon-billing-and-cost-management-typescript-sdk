import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateBillEstimate = {
  AwsbcmPricingCalculatorUpdateBillEstimate: "AWSBCMPricingCalculator.UpdateBillEstimate",
} as const;
export type XAmzTargetUpdateBillEstimate =
  | (typeof XAmzTargetUpdateBillEstimate)[keyof typeof XAmzTargetUpdateBillEstimate]
  | (string & {});

export const xAmzTargetUpdateBillEstimateSchema: EnumSchema<XAmzTargetUpdateBillEstimate> =
  s.enumOf<XAmzTargetUpdateBillEstimate>(XAmzTargetUpdateBillEstimate);
