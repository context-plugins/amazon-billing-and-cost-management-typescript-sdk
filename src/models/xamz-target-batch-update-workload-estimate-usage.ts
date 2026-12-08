import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchUpdateWorkloadEstimateUsage = {
  AwsbcmPricingCalculatorBatchUpdateWorkloadEstimateUsage:
    "AWSBCMPricingCalculator.BatchUpdateWorkloadEstimateUsage",
} as const;
export type XAmzTargetBatchUpdateWorkloadEstimateUsage =
  | (typeof XAmzTargetBatchUpdateWorkloadEstimateUsage)[keyof typeof XAmzTargetBatchUpdateWorkloadEstimateUsage]
  | (string & {});

export const xAmzTargetBatchUpdateWorkloadEstimateUsageSchema: EnumSchema<XAmzTargetBatchUpdateWorkloadEstimateUsage> =
  s.enumOf<XAmzTargetBatchUpdateWorkloadEstimateUsage>(XAmzTargetBatchUpdateWorkloadEstimateUsage);
