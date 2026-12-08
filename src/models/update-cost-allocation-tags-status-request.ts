import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costAllocationTagStatusEntrySchema,
  type CostAllocationTagStatusEntry,
} from "./cost-allocation-tag-status-entry.js";

export type UpdateCostAllocationTagsStatusRequest = {
  /**
   * The list of CostAllocationTagStatusEntry objects that are used to update cost allocation tags
   * status for this request.
   */
  costAllocationTagsStatus: CostAllocationTagStatusEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCostAllocationTagsStatusRequestSchema: Schema<UpdateCostAllocationTagsStatusRequest> =
  s.object<UpdateCostAllocationTagsStatusRequest>(
    {
      costAllocationTagsStatus: s.array(s.lazy(() => costAllocationTagStatusEntrySchema)),
      _keysMap: {
        costAllocationTagsStatus: "CostAllocationTagsStatus",
      },
    },
    { additionalProperties: s.json() },
  );
