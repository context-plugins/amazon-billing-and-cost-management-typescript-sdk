import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateWorkloadEstimate = {
  AwsbcmPricingCalculatorUpdateWorkloadEstimate: "AWSBCMPricingCalculator.UpdateWorkloadEstimate",
} as const;
export type XAmzTargetUpdateWorkloadEstimate =
  | (typeof XAmzTargetUpdateWorkloadEstimate)[keyof typeof XAmzTargetUpdateWorkloadEstimate]
  | (string & {});

export const xAmzTargetUpdateWorkloadEstimateSchema: EnumSchema<XAmzTargetUpdateWorkloadEstimate> =
  s.enumOf<XAmzTargetUpdateWorkloadEstimate>(XAmzTargetUpdateWorkloadEstimate);
