import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillEstimateInputUsageModifications = {
  AwsbcmPricingCalculatorListBillEstimateInputUsageModifications:
    "AWSBCMPricingCalculator.ListBillEstimateInputUsageModifications",
} as const;
export type XAmzTargetListBillEstimateInputUsageModifications =
  | (typeof XAmzTargetListBillEstimateInputUsageModifications)[keyof typeof XAmzTargetListBillEstimateInputUsageModifications]
  | (string & {});

export const xAmzTargetListBillEstimateInputUsageModificationsSchema: EnumSchema<XAmzTargetListBillEstimateInputUsageModifications> =
  s.enumOf<XAmzTargetListBillEstimateInputUsageModifications>(
    XAmzTargetListBillEstimateInputUsageModifications,
  );
