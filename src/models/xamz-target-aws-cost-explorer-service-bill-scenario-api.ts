import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceBillScenarioApi = {
  AwsbcmPricingCalculatorCreateBillScenario: "AWSBCMPricingCalculator.CreateBillScenario",
} as const;
export type XAmzTargetAwsCostExplorerServiceBillScenarioApi =
  | (typeof XAmzTargetAwsCostExplorerServiceBillScenarioApi)[keyof typeof XAmzTargetAwsCostExplorerServiceBillScenarioApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceBillScenarioApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceBillScenarioApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceBillScenarioApi>(XAmzTargetAwsCostExplorerServiceBillScenarioApi);
