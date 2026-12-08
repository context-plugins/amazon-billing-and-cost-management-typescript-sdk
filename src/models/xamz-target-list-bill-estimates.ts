import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillEstimates = {
  AwsbcmPricingCalculatorListBillEstimates: "AWSBCMPricingCalculator.ListBillEstimates",
} as const;
export type XAmzTargetListBillEstimates =
  | (typeof XAmzTargetListBillEstimates)[keyof typeof XAmzTargetListBillEstimates]
  | (string & {});

export const xAmzTargetListBillEstimatesSchema: EnumSchema<XAmzTargetListBillEstimates> =
  s.enumOf<XAmzTargetListBillEstimates>(XAmzTargetListBillEstimates);
