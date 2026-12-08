import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeDateTimeValueSchema, type TypeDateTimeValue } from "./type-date-time-value.js";

export type DateTimeValue = {
  /**
   * The type of date/time value: ABSOLUTE for specific dates or RELATIVE for dynamic time periods.
   */
  type: TypeDateTimeValue;
  /** The actual date/time value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateTimeValueSchema: Schema<DateTimeValue> = s.object<DateTimeValue>(
  {
    type: typeDateTimeValueSchema,
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
