import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCostAllocationTagsStatusError = {
  /** The key for the cost allocation tag. */
  tagKey?: string;
  /** An error code representing why the action failed on this entry. */
  code?: string;
  /** A message explaining why the action failed on this entry. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCostAllocationTagsStatusErrorSchema: Schema<UpdateCostAllocationTagsStatusError> =
  s.object<UpdateCostAllocationTagsStatusError>(
    {
      tagKey: s.optional(s.string()),
      code: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        tagKey: "TagKey",
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
