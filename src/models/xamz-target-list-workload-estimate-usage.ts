import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWorkloadEstimateUsage = {
  AwsbcmPricingCalculatorListWorkloadEstimateUsage: "AWSBCMPricingCalculator.ListWorkloadEstimateUsage",
} as const;
export type XAmzTargetListWorkloadEstimateUsage =
  | (typeof XAmzTargetListWorkloadEstimateUsage)[keyof typeof XAmzTargetListWorkloadEstimateUsage]
  | (string & {});

export const xAmzTargetListWorkloadEstimateUsageSchema: EnumSchema<XAmzTargetListWorkloadEstimateUsage> =
  s.enumOf<XAmzTargetListWorkloadEstimateUsage>(XAmzTargetListWorkloadEstimateUsage);
