import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWorkloadEstimates = {
  AwsbcmPricingCalculatorListWorkloadEstimates: "AWSBCMPricingCalculator.ListWorkloadEstimates",
} as const;
export type XAmzTargetListWorkloadEstimates =
  | (typeof XAmzTargetListWorkloadEstimates)[keyof typeof XAmzTargetListWorkloadEstimates]
  | (string & {});

export const xAmzTargetListWorkloadEstimatesSchema: EnumSchema<XAmzTargetListWorkloadEstimates> =
  s.enumOf<XAmzTargetListWorkloadEstimates>(XAmzTargetListWorkloadEstimates);
