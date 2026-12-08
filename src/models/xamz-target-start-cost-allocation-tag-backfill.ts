import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartCostAllocationTagBackfill = {
  AwsInsightsIndexServiceStartCostAllocationTagBackfill:
    "AWSInsightsIndexService.StartCostAllocationTagBackfill",
} as const;
export type XAmzTargetStartCostAllocationTagBackfill =
  | (typeof XAmzTargetStartCostAllocationTagBackfill)[keyof typeof XAmzTargetStartCostAllocationTagBackfill]
  | (string & {});

export const xAmzTargetStartCostAllocationTagBackfillSchema: EnumSchema<XAmzTargetStartCostAllocationTagBackfill> =
  s.enumOf<XAmzTargetStartCostAllocationTagBackfill>(XAmzTargetStartCostAllocationTagBackfill);
