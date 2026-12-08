import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source of the recommendation. */
export const Source = {
  ComputeOptimizer: "ComputeOptimizer",
  CostExplorer: "CostExplorer",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
