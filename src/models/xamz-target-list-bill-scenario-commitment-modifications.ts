import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillScenarioCommitmentModifications = {
  AwsbcmPricingCalculatorListBillScenarioCommitmentModifications:
    "AWSBCMPricingCalculator.ListBillScenarioCommitmentModifications",
} as const;
export type XAmzTargetListBillScenarioCommitmentModifications =
  | (typeof XAmzTargetListBillScenarioCommitmentModifications)[keyof typeof XAmzTargetListBillScenarioCommitmentModifications]
  | (string & {});

export const xAmzTargetListBillScenarioCommitmentModificationsSchema: EnumSchema<XAmzTargetListBillScenarioCommitmentModifications> =
  s.enumOf<XAmzTargetListBillScenarioCommitmentModifications>(
    XAmzTargetListBillScenarioCommitmentModifications,
  );
