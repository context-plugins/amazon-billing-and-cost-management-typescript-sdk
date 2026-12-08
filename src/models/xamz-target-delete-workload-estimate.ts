import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteWorkloadEstimate = {
  AwsbcmPricingCalculatorDeleteWorkloadEstimate: "AWSBCMPricingCalculator.DeleteWorkloadEstimate",
} as const;
export type XAmzTargetDeleteWorkloadEstimate =
  | (typeof XAmzTargetDeleteWorkloadEstimate)[keyof typeof XAmzTargetDeleteWorkloadEstimate]
  | (string & {});

export const xAmzTargetDeleteWorkloadEstimateSchema: EnumSchema<XAmzTargetDeleteWorkloadEstimate> =
  s.enumOf<XAmzTargetDeleteWorkloadEstimate>(XAmzTargetDeleteWorkloadEstimate);
