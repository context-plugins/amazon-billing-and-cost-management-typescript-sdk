import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The term that you want the Savings Plans commitment for. */
export const TermInYears = {
  OneYear: "ONE_YEAR",
  ThreeYears: "THREE_YEARS",
} as const;
export type TermInYears = (typeof TermInYears)[keyof typeof TermInYears] | (string & {});

export const termInYearsSchema: EnumSchema<TermInYears> = s.enumOf<TermInYears>(TermInYears);
