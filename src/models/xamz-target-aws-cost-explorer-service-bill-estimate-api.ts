import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceBillEstimateApi = {
  AwsbcmPricingCalculatorCreateBillEstimate: "AWSBCMPricingCalculator.CreateBillEstimate",
} as const;
export type XAmzTargetAwsCostExplorerServiceBillEstimateApi =
  | (typeof XAmzTargetAwsCostExplorerServiceBillEstimateApi)[keyof typeof XAmzTargetAwsCostExplorerServiceBillEstimateApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceBillEstimateApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceBillEstimateApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceBillEstimateApi>(XAmzTargetAwsCostExplorerServiceBillEstimateApi);
