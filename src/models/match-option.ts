import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MatchOption = {
  Equals: "EQUALS",
  Absent: "ABSENT",
  StartsWith: "STARTS_WITH",
  EndsWith: "ENDS_WITH",
  Contains: "CONTAINS",
  CaseSensitive: "CASE_SENSITIVE",
  CaseInsensitive: "CASE_INSENSITIVE",
  GreaterThanOrEqual: "GREATER_THAN_OR_EQUAL",
} as const;
export type MatchOption = (typeof MatchOption)[keyof typeof MatchOption] | (string & {});

export const matchOptionSchema: EnumSchema<MatchOption> = s.enumOf<MatchOption>(MatchOption);
