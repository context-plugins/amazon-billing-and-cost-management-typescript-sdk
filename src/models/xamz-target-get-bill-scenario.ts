import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBillScenario = {
  AwsbcmPricingCalculatorGetBillScenario: "AWSBCMPricingCalculator.GetBillScenario",
} as const;
export type XAmzTargetGetBillScenario =
  | (typeof XAmzTargetGetBillScenario)[keyof typeof XAmzTargetGetBillScenario]
  | (string & {});

export const xAmzTargetGetBillScenarioSchema: EnumSchema<XAmzTargetGetBillScenario> =
  s.enumOf<XAmzTargetGetBillScenario>(XAmzTargetGetBillScenario);
