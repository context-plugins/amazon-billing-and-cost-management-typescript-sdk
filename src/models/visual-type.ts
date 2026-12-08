import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of visualization to use for the data. */
export const VisualType = {
  Line: "LINE",
  Bar: "BAR",
  Stack: "STACK",
} as const;
export type VisualType = (typeof VisualType)[keyof typeof VisualType] | (string & {});

export const visualTypeSchema: EnumSchema<VisualType> = s.enumOf<VisualType>(VisualType);
