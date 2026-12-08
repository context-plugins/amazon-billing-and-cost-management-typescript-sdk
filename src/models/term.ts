import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The preferred length of the commitment period. If the value is null, it will default to
 * ThreeYears (highest savings) where applicable.
 */
export const Term = {
  OneYear: "OneYear",
  ThreeYears: "ThreeYears",
} as const;
export type Term = (typeof Term)[keyof typeof Term] | (string & {});

export const termSchema: EnumSchema<Term> = s.enumOf<Term>(Term);
