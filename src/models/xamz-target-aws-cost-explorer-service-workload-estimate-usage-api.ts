import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi = {
  AwsbcmPricingCalculatorBatchCreateWorkloadEstimateUsage:
    "AWSBCMPricingCalculator.BatchCreateWorkloadEstimateUsage",
} as const;
export type XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi =
  | (typeof XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi)[keyof typeof XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi>(
    XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi,
  );
