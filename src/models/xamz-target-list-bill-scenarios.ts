import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBillScenarios = {
  AwsbcmPricingCalculatorListBillScenarios: "AWSBCMPricingCalculator.ListBillScenarios",
} as const;
export type XAmzTargetListBillScenarios =
  | (typeof XAmzTargetListBillScenarios)[keyof typeof XAmzTargetListBillScenarios]
  | (string & {});

export const xAmzTargetListBillScenariosSchema: EnumSchema<XAmzTargetListBillScenarios> =
  s.enumOf<XAmzTargetListBillScenarios>(XAmzTargetListBillScenarios);
