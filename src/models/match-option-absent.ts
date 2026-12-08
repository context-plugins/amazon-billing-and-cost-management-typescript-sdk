import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MatchOptionAbsent = {
  Equals: "EQUALS",
  Absent: "ABSENT",
  StartsWith: "STARTS_WITH",
  EndsWith: "ENDS_WITH",
  Contains: "CONTAINS",
  GreaterThanOrEqual: "GREATER_THAN_OR_EQUAL",
  CaseSensitive: "CASE_SENSITIVE",
  CaseInsensitive: "CASE_INSENSITIVE",
} as const;
export type MatchOptionAbsent = (typeof MatchOptionAbsent)[keyof typeof MatchOptionAbsent] | (string & {});

export const matchOptionAbsentSchema: EnumSchema<MatchOptionAbsent> =
  s.enumOf<MatchOptionAbsent>(MatchOptionAbsent);
