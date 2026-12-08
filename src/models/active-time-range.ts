import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActiveTimeRange = {
  /** The inclusive time range start date. */
  activeAfterInclusive: string;
  /** The inclusive time range end date. */
  activeBeforeInclusive: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activeTimeRangeSchema: Schema<ActiveTimeRange> = s.object<ActiveTimeRange>(
  {
    activeAfterInclusive: s.string(),
    activeBeforeInclusive: s.string(),
  },
  { additionalProperties: s.json() },
);
