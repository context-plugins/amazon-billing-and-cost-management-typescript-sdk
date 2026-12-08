import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCostAllocationTagStatusEntrySchema,
  type StatusCostAllocationTagStatusEntry,
} from "./status-cost-allocation-tag-status-entry.js";

export type CostAllocationTagStatusEntry = {
  /** The key for the cost allocation tag. */
  tagKey: string;
  /** The status of a cost allocation tag. */
  status: StatusCostAllocationTagStatusEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costAllocationTagStatusEntrySchema: Schema<CostAllocationTagStatusEntry> =
  s.object<CostAllocationTagStatusEntry>(
    {
      tagKey: s.string(),
      status: statusCostAllocationTagStatusEntrySchema,
      _keysMap: {
        tagKey: "TagKey",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
