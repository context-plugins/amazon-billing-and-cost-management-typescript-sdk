import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBillScenario = {
  AwsbcmPricingCalculatorDeleteBillScenario: "AWSBCMPricingCalculator.DeleteBillScenario",
} as const;
export type XAmzTargetDeleteBillScenario =
  | (typeof XAmzTargetDeleteBillScenario)[keyof typeof XAmzTargetDeleteBillScenario]
  | (string & {});

export const xAmzTargetDeleteBillScenarioSchema: EnumSchema<XAmzTargetDeleteBillScenario> =
  s.enumOf<XAmzTargetDeleteBillScenario>(XAmzTargetDeleteBillScenario);
