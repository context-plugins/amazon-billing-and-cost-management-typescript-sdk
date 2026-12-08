import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ImplementationEffort = {
  VeryLow: "VeryLow",
  Low: "Low",
  Medium: "Medium",
  High: "High",
  VeryHigh: "VeryHigh",
} as const;
export type ImplementationEffort =
  | (typeof ImplementationEffort)[keyof typeof ImplementationEffort]
  | (string & {});

export const implementationEffortSchema: EnumSchema<ImplementationEffort> =
  s.enumOf<ImplementationEffort>(ImplementationEffort);
