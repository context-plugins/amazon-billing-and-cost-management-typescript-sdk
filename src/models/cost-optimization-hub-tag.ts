import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CostOptimizationHubTag = {
  /** The key that's associated with the tag. */
  key?: string;
  /** The value that's associated with the tag. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costOptimizationHubTagSchema: Schema<CostOptimizationHubTag> = s.object<CostOptimizationHubTag>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
