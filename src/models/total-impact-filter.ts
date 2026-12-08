import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { numericOperatorSchema, type NumericOperator } from "./numeric-operator.js";

export type TotalImpactFilter = {
  /** The comparing value that's used in the filter. */
  numericOperator: NumericOperator;
  /** The lower bound dollar value that's used in the filter. */
  startValue: number;
  /** The upper bound dollar value that's used in the filter. */
  endValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const totalImpactFilterSchema: Schema<TotalImpactFilter> = s.object<TotalImpactFilter>(
  {
    numericOperator: numericOperatorSchema,
    startValue: s.float64(),
    endValue: s.optional(s.float64()),
    _keysMap: {
      numericOperator: "NumericOperator",
      startValue: "StartValue",
      endValue: "EndValue",
    },
  },
  { additionalProperties: s.json() },
);
