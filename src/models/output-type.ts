import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The output type for the data export. */
export const OutputType = {
  Custom: "CUSTOM",
  Athena: "ATHENA",
  Redshift: "REDSHIFT",
} as const;
export type OutputType = (typeof OutputType)[keyof typeof OutputType] | (string & {});

export const outputTypeSchema: EnumSchema<OutputType> = s.enumOf<OutputType>(OutputType);
