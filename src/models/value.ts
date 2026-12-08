import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The preference value. Valid values: ENABLED or DISABLED. */
export const Value = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type Value = (typeof Value)[keyof typeof Value] | (string & {});

export const valueSchema: EnumSchema<Value> = s.enumOf<Value>(Value);
