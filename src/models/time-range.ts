import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeRange = {
  /** The inclusive start date of the time range. */
  beginDateInclusive?: string;
  /** The inclusive end date of the time range. */
  endDateInclusive?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeRangeSchema: Schema<TimeRange> = s.object<TimeRange>(
  {
    beginDateInclusive: s.optional(s.string()),
    endDateInclusive: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
