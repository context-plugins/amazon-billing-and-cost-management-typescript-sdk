import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Cost Management product name of the applied status. */
export const Component = {
  CostExplorer: "COST_EXPLORER",
} as const;
export type Component = (typeof Component)[keyof typeof Component] | (string & {});

export const componentSchema: EnumSchema<Component> = s.enumOf<Component>(Component);
