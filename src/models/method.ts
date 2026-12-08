import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method that's used to define how to split your source costs across your targets. Proportional
 * - Allocates charges across your targets based on the proportional weighted cost of each target.
 * Fixed - Allocates charges across your targets based on your defined allocation percentage. >Even
 * - Allocates costs evenly across all targets.
 */
export const Method = {
  Fixed: "FIXED",
  Proportional: "PROPORTIONAL",
  Even: "EVEN",
} as const;
export type Method = (typeof Method)[keyof typeof Method] | (string & {});

export const methodSchema: EnumSchema<Method> = s.enumOf<Method>(Method);
