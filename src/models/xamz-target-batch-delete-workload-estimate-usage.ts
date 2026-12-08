import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDeleteWorkloadEstimateUsage = {
  AwsbcmPricingCalculatorBatchDeleteWorkloadEstimateUsage:
    "AWSBCMPricingCalculator.BatchDeleteWorkloadEstimateUsage",
} as const;
export type XAmzTargetBatchDeleteWorkloadEstimateUsage =
  | (typeof XAmzTargetBatchDeleteWorkloadEstimateUsage)[keyof typeof XAmzTargetBatchDeleteWorkloadEstimateUsage]
  | (string & {});

export const xAmzTargetBatchDeleteWorkloadEstimateUsageSchema: EnumSchema<XAmzTargetBatchDeleteWorkloadEstimateUsage> =
  s.enumOf<XAmzTargetBatchDeleteWorkloadEstimateUsage>(XAmzTargetBatchDeleteWorkloadEstimateUsage);
