import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Interval = {
  /** The start date of the interval. This date is included in the interval. */
  startDateInclusive: string;
  /** The end date of the interval. This date is included in the interval. */
  endDateInclusive: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intervalSchema: Schema<Interval> = s.object<Interval>(
  {
    startDateInclusive: s.string(),
    endDateInclusive: s.string(),
  },
  { additionalProperties: s.json() },
);
