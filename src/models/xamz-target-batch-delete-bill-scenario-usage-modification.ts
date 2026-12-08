import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDeleteBillScenarioUsageModification = {
  AwsbcmPricingCalculatorBatchDeleteBillScenarioUsageModification:
    "AWSBCMPricingCalculator.BatchDeleteBillScenarioUsageModification",
} as const;
export type XAmzTargetBatchDeleteBillScenarioUsageModification =
  | (typeof XAmzTargetBatchDeleteBillScenarioUsageModification)[keyof typeof XAmzTargetBatchDeleteBillScenarioUsageModification]
  | (string & {});

export const xAmzTargetBatchDeleteBillScenarioUsageModificationSchema: EnumSchema<XAmzTargetBatchDeleteBillScenarioUsageModification> =
  s.enumOf<XAmzTargetBatchDeleteBillScenarioUsageModification>(
    XAmzTargetBatchDeleteBillScenarioUsageModification,
  );
