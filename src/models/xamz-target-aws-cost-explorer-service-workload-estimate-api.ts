import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi = {
  AwsbcmPricingCalculatorCreateWorkloadEstimate: "AWSBCMPricingCalculator.CreateWorkloadEstimate",
} as const;
export type XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi =
  | (typeof XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi)[keyof typeof XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceWorkloadEstimateApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi>(
    XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi,
  );
