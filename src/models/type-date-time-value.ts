import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of date/time value: ABSOLUTE for specific dates or RELATIVE for dynamic time periods.
 */
export const TypeDateTimeValue = {
  Absolute: "ABSOLUTE",
  Relative: "RELATIVE",
} as const;
export type TypeDateTimeValue = (typeof TypeDateTimeValue)[keyof typeof TypeDateTimeValue] | (string & {});

export const typeDateTimeValueSchema: EnumSchema<TypeDateTimeValue> =
  s.enumOf<TypeDateTimeValue>(TypeDateTimeValue);
