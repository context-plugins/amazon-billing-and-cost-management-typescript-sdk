import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCostAllocationTagBackfillHistory = {
  AwsInsightsIndexServiceListCostAllocationTagBackfillHistory:
    "AWSInsightsIndexService.ListCostAllocationTagBackfillHistory",
} as const;
export type XAmzTargetListCostAllocationTagBackfillHistory =
  | (typeof XAmzTargetListCostAllocationTagBackfillHistory)[keyof typeof XAmzTargetListCostAllocationTagBackfillHistory]
  | (string & {});

export const xAmzTargetListCostAllocationTagBackfillHistorySchema: EnumSchema<XAmzTargetListCostAllocationTagBackfillHistory> =
  s.enumOf<XAmzTargetListCostAllocationTagBackfillHistory>(XAmzTargetListCostAllocationTagBackfillHistory);
