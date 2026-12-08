import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateCostAllocationTagsStatusErrorSchema,
  type UpdateCostAllocationTagsStatusError,
} from "./update-cost-allocation-tags-status-error.js";

export type UpdateCostAllocationTagsStatusResponse = {
  /**
   * A list of UpdateCostAllocationTagsStatusError objects with error details about each cost
   * allocation tag that can't be updated. If there's no failure, an empty array returns.
   */
  errors?: UpdateCostAllocationTagsStatusError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCostAllocationTagsStatusResponseSchema: Schema<UpdateCostAllocationTagsStatusResponse> =
  s.object<UpdateCostAllocationTagsStatusResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => updateCostAllocationTagsStatusErrorSchema))),
      _keysMap: {
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
