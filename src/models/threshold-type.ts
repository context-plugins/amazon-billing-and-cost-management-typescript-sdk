import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of threshold for a notification. For ABSOLUTE_VALUE thresholds, Amazon Web Services
 * notifies you when you go over or are forecasted to go over your total cost threshold. For
 * PERCENTAGE thresholds, Amazon Web Services notifies you when you go over or are forecasted to go
 * over a certain percentage of your forecasted spend. For example, if you have a budget for 200
 * dollars and you have a PERCENTAGE threshold of 80%, Amazon Web Services notifies you when you go
 * over 160 dollars.
 */
export const ThresholdType = {
  Percentage: "PERCENTAGE",
  AbsoluteValue: "ABSOLUTE_VALUE",
} as const;
export type ThresholdType = (typeof ThresholdType)[keyof typeof ThresholdType] | (string & {});

export const thresholdTypeSchema: EnumSchema<ThresholdType> = s.enumOf<ThresholdType>(ThresholdType);
