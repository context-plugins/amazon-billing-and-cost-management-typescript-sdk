import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateBillScenario = {
  AwsbcmPricingCalculatorUpdateBillScenario: "AWSBCMPricingCalculator.UpdateBillScenario",
} as const;
export type XAmzTargetUpdateBillScenario =
  | (typeof XAmzTargetUpdateBillScenario)[keyof typeof XAmzTargetUpdateBillScenario]
  | (string & {});

export const xAmzTargetUpdateBillScenarioSchema: EnumSchema<XAmzTargetUpdateBillScenario> =
  s.enumOf<XAmzTargetUpdateBillScenario>(XAmzTargetUpdateBillScenario);
