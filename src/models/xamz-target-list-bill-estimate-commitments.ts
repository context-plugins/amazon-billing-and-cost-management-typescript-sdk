import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillEstimateCommitments = {
  AwsbcmPricingCalculatorListBillEstimateCommitments: "AWSBCMPricingCalculator.ListBillEstimateCommitments",
} as const;
export type XAmzTargetListBillEstimateCommitments =
  | (typeof XAmzTargetListBillEstimateCommitments)[keyof typeof XAmzTargetListBillEstimateCommitments]
  | (string & {});

export const xAmzTargetListBillEstimateCommitmentsSchema: EnumSchema<XAmzTargetListBillEstimateCommitments> =
  s.enumOf<XAmzTargetListBillEstimateCommitments>(XAmzTargetListBillEstimateCommitments);
