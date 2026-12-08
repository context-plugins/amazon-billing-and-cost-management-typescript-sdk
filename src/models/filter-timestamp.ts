import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterTimestamp = {
  /** Include results after this timestamp. */
  afterTimestamp?: string;
  /** Include results before this timestamp. */
  beforeTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterTimestampSchema: Schema<FilterTimestamp> = s.object<FilterTimestamp>(
  {
    afterTimestamp: s.optional(s.string()),
    beforeTimestamp: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
