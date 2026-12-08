import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The comparing value that's used in the filter. */
export const NumericOperator = {
  Equal: "EQUAL",
  GreaterThanOrEqual: "GREATER_THAN_OR_EQUAL",
  LessThanOrEqual: "LESS_THAN_OR_EQUAL",
  GreaterThan: "GREATER_THAN",
  LessThan: "LESS_THAN",
  Between: "BETWEEN",
} as const;
export type NumericOperator = (typeof NumericOperator)[keyof typeof NumericOperator] | (string & {});

export const numericOperatorSchema: EnumSchema<NumericOperator> = s.enumOf<NumericOperator>(NumericOperator);
