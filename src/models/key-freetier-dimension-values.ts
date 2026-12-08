import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the dimension that you want to filter on. */
export const KeyFreetierDimensionValues = {
  Service: "SERVICE",
  Operation: "OPERATION",
  UsageType: "USAGE_TYPE",
  Region: "REGION",
  FreeTierType: "FREE_TIER_TYPE",
  Description: "DESCRIPTION",
  UsagePercentage: "USAGE_PERCENTAGE",
} as const;
export type KeyFreetierDimensionValues =
  | (typeof KeyFreetierDimensionValues)[keyof typeof KeyFreetierDimensionValues]
  | (string & {});

export const keyFreetierDimensionValuesSchema: EnumSchema<KeyFreetierDimensionValues> =
  s.enumOf<KeyFreetierDimensionValues>(KeyFreetierDimensionValues);
