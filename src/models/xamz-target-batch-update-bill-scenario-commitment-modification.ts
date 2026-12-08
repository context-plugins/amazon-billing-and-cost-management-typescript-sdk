import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchUpdateBillScenarioCommitmentModification = {
  AwsbcmPricingCalculatorBatchUpdateBillScenarioCommitmentModification:
    "AWSBCMPricingCalculator.BatchUpdateBillScenarioCommitmentModification",
} as const;
export type XAmzTargetBatchUpdateBillScenarioCommitmentModification =
  | (typeof XAmzTargetBatchUpdateBillScenarioCommitmentModification)[keyof typeof XAmzTargetBatchUpdateBillScenarioCommitmentModification]
  | (string & {});

export const xAmzTargetBatchUpdateBillScenarioCommitmentModificationSchema: EnumSchema<XAmzTargetBatchUpdateBillScenarioCommitmentModification> =
  s.enumOf<XAmzTargetBatchUpdateBillScenarioCommitmentModification>(
    XAmzTargetBatchUpdateBillScenarioCommitmentModification,
  );
