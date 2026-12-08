import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How many days of previous usage that Amazon Web Services considers when making this
 * recommendation.
 */
export const LookbackPeriodInDays = {
  SevenDays: "SEVEN_DAYS",
  ThirtyDays: "THIRTY_DAYS",
  SixtyDays: "SIXTY_DAYS",
} as const;
export type LookbackPeriodInDays =
  | (typeof LookbackPeriodInDays)[keyof typeof LookbackPeriodInDays]
  | (string & {});

export const lookbackPeriodInDaysSchema: EnumSchema<LookbackPeriodInDays> =
  s.enumOf<LookbackPeriodInDays>(LookbackPeriodInDays);
