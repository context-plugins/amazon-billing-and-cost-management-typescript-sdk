import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ActionThresholdType = {
  Percentage: "PERCENTAGE",
  AbsoluteValue: "ABSOLUTE_VALUE",
} as const;
export type ActionThresholdType =
  | (typeof ActionThresholdType)[keyof typeof ActionThresholdType]
  | (string & {});

export const actionThresholdTypeSchema: EnumSchema<ActionThresholdType> =
  s.enumOf<ActionThresholdType>(ActionThresholdType);
