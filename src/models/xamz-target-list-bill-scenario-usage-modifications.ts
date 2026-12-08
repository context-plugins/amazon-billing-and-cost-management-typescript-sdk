import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillScenarioUsageModifications = {
  AwsbcmPricingCalculatorListBillScenarioUsageModifications:
    "AWSBCMPricingCalculator.ListBillScenarioUsageModifications",
} as const;
export type XAmzTargetListBillScenarioUsageModifications =
  | (typeof XAmzTargetListBillScenarioUsageModifications)[keyof typeof XAmzTargetListBillScenarioUsageModifications]
  | (string & {});

export const xAmzTargetListBillScenarioUsageModificationsSchema: EnumSchema<XAmzTargetListBillScenarioUsageModifications> =
  s.enumOf<XAmzTargetListBillScenarioUsageModifications>(XAmzTargetListBillScenarioUsageModifications);
