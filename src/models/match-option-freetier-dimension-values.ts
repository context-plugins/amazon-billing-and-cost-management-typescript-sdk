import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MatchOptionFreetierDimensionValues = {
  Equals: "EQUALS",
  StartsWith: "STARTS_WITH",
  EndsWith: "ENDS_WITH",
  Contains: "CONTAINS",
  GreaterThanOrEqual: "GREATER_THAN_OR_EQUAL",
} as const;
export type MatchOptionFreetierDimensionValues =
  | (typeof MatchOptionFreetierDimensionValues)[keyof typeof MatchOptionFreetierDimensionValues]
  | (string & {});

export const matchOptionFreetierDimensionValuesSchema: EnumSchema<MatchOptionFreetierDimensionValues> =
  s.enumOf<MatchOptionFreetierDimensionValues>(MatchOptionFreetierDimensionValues);
