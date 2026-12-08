import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchUpdateBillScenarioUsageModification = {
  AwsbcmPricingCalculatorBatchUpdateBillScenarioUsageModification:
    "AWSBCMPricingCalculator.BatchUpdateBillScenarioUsageModification",
} as const;
export type XAmzTargetBatchUpdateBillScenarioUsageModification =
  | (typeof XAmzTargetBatchUpdateBillScenarioUsageModification)[keyof typeof XAmzTargetBatchUpdateBillScenarioUsageModification]
  | (string & {});

export const xAmzTargetBatchUpdateBillScenarioUsageModificationSchema: EnumSchema<XAmzTargetBatchUpdateBillScenarioUsageModification> =
  s.enumOf<XAmzTargetBatchUpdateBillScenarioUsageModification>(
    XAmzTargetBatchUpdateBillScenarioUsageModification,
  );
