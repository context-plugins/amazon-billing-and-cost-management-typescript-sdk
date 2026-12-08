import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateTimeValueSchema, type DateTimeValue } from "./date-time-value.js";

export type DateTimeRange = {
  startTime: DateTimeValue;
  endTime: DateTimeValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateTimeRangeSchema: Schema<DateTimeRange> = s.object<DateTimeRange>(
  {
    startTime: dateTimeValueSchema,
    endTime: dateTimeValueSchema,
  },
  { additionalProperties: s.json() },
);
