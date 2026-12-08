import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCostAllocationTags = {
  AwsInsightsIndexServiceListCostAllocationTags: "AWSInsightsIndexService.ListCostAllocationTags",
} as const;
export type XAmzTargetListCostAllocationTags =
  | (typeof XAmzTargetListCostAllocationTags)[keyof typeof XAmzTargetListCostAllocationTags]
  | (string & {});

export const xAmzTargetListCostAllocationTagsSchema: EnumSchema<XAmzTargetListCostAllocationTags> =
  s.enumOf<XAmzTargetListCostAllocationTags>(XAmzTargetListCostAllocationTags);
