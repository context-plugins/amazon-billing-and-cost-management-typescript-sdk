import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The comparison that's used for this notification. */
export const ComparisonOperator = {
  GreaterThan: "GREATER_THAN",
  LessThan: "LESS_THAN",
  EqualTo: "EQUAL_TO",
} as const;
export type ComparisonOperator = (typeof ComparisonOperator)[keyof typeof ComparisonOperator] | (string & {});

export const comparisonOperatorSchema: EnumSchema<ComparisonOperator> =
  s.enumOf<ComparisonOperator>(ComparisonOperator);
