import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of cost allocation tag keys that are returned for this request. */
export const StatusListCostAllocationTagsRequest = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusListCostAllocationTagsRequest =
  | (typeof StatusListCostAllocationTagsRequest)[keyof typeof StatusListCostAllocationTagsRequest]
  | (string & {});

export const statusListCostAllocationTagsRequestSchema: EnumSchema<StatusListCostAllocationTagsRequest> =
  s.enumOf<StatusListCostAllocationTagsRequest>(StatusListCostAllocationTagsRequest);
