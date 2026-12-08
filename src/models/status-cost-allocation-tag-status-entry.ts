import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a cost allocation tag. */
export const StatusCostAllocationTagStatusEntry = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusCostAllocationTagStatusEntry =
  | (typeof StatusCostAllocationTagStatusEntry)[keyof typeof StatusCostAllocationTagStatusEntry]
  | (string & {});

export const statusCostAllocationTagStatusEntrySchema: EnumSchema<StatusCostAllocationTagStatusEntry> =
  s.enumOf<StatusCostAllocationTagStatusEntry>(StatusCostAllocationTagStatusEntry);
