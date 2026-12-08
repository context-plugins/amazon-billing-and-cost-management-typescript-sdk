import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetWorkloadEstimate = {
  AwsbcmPricingCalculatorGetWorkloadEstimate: "AWSBCMPricingCalculator.GetWorkloadEstimate",
} as const;
export type XAmzTargetGetWorkloadEstimate =
  | (typeof XAmzTargetGetWorkloadEstimate)[keyof typeof XAmzTargetGetWorkloadEstimate]
  | (string & {});

export const xAmzTargetGetWorkloadEstimateSchema: EnumSchema<XAmzTargetGetWorkloadEstimate> =
  s.enumOf<XAmzTargetGetWorkloadEstimate>(XAmzTargetGetWorkloadEstimate);
