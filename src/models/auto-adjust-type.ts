import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The string that defines whether your budget auto-adjusts based on historical or forecasted data.
 */
export const AutoAdjustType = {
  Historical: "HISTORICAL",
  Forecast: "FORECAST",
} as const;
export type AutoAdjustType = (typeof AutoAdjustType)[keyof typeof AutoAdjustType] | (string & {});

export const autoAdjustTypeSchema: EnumSchema<AutoAdjustType> = s.enumOf<AutoAdjustType>(AutoAdjustType);
