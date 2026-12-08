import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDeleteBillScenarioCommitmentModification = {
  AwsbcmPricingCalculatorBatchDeleteBillScenarioCommitmentModification:
    "AWSBCMPricingCalculator.BatchDeleteBillScenarioCommitmentModification",
} as const;
export type XAmzTargetBatchDeleteBillScenarioCommitmentModification =
  | (typeof XAmzTargetBatchDeleteBillScenarioCommitmentModification)[keyof typeof XAmzTargetBatchDeleteBillScenarioCommitmentModification]
  | (string & {});

export const xAmzTargetBatchDeleteBillScenarioCommitmentModificationSchema: EnumSchema<XAmzTargetBatchDeleteBillScenarioCommitmentModification> =
  s.enumOf<XAmzTargetBatchDeleteBillScenarioCommitmentModification>(
    XAmzTargetBatchDeleteBillScenarioCommitmentModification,
  );
