import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillEstimateInputCommitmentModifications = {
  AwsbcmPricingCalculatorListBillEstimateInputCommitmentModifications:
    "AWSBCMPricingCalculator.ListBillEstimateInputCommitmentModifications",
} as const;
export type XAmzTargetListBillEstimateInputCommitmentModifications =
  | (typeof XAmzTargetListBillEstimateInputCommitmentModifications)[keyof typeof XAmzTargetListBillEstimateInputCommitmentModifications]
  | (string & {});

export const xAmzTargetListBillEstimateInputCommitmentModificationsSchema: EnumSchema<XAmzTargetListBillEstimateInputCommitmentModifications> =
  s.enumOf<XAmzTargetListBillEstimateInputCommitmentModifications>(
    XAmzTargetListBillEstimateInputCommitmentModifications,
  );
