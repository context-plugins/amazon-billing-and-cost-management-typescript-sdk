import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The length of time until a budget resets the actual and forecasted spend. */
export const TimeUnit = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Quarterly: "QUARTERLY",
  Annually: "ANNUALLY",
  Custom: "CUSTOM",
} as const;
export type TimeUnit = (typeof TimeUnit)[keyof typeof TimeUnit] | (string & {});

export const timeUnitSchema: EnumSchema<TimeUnit> = s.enumOf<TimeUnit>(TimeUnit);
