import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCostAllocationTagsStatus = {
  AwsInsightsIndexServiceUpdateCostAllocationTagsStatus:
    "AWSInsightsIndexService.UpdateCostAllocationTagsStatus",
} as const;
export type XAmzTargetUpdateCostAllocationTagsStatus =
  | (typeof XAmzTargetUpdateCostAllocationTagsStatus)[keyof typeof XAmzTargetUpdateCostAllocationTagsStatus]
  | (string & {});

export const xAmzTargetUpdateCostAllocationTagsStatusSchema: EnumSchema<XAmzTargetUpdateCostAllocationTagsStatus> =
  s.enumOf<XAmzTargetUpdateCostAllocationTagsStatus>(XAmzTargetUpdateCostAllocationTagsStatus);
