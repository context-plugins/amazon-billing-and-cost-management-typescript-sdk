import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The match option for the filter (e.g., equals, contains). */
export const MatchOptionStartswith = {
  Equals: "EQUALS",
  StartsWith: "STARTS_WITH",
  Contains: "CONTAINS",
} as const;
export type MatchOptionStartswith =
  | (typeof MatchOptionStartswith)[keyof typeof MatchOptionStartswith]
  | (string & {});

export const matchOptionStartswithSchema: EnumSchema<MatchOptionStartswith> =
  s.enumOf<MatchOptionStartswith>(MatchOptionStartswith);
