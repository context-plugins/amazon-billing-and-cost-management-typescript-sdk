import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComparisonMetricValue = {
  /** The numeric value for the baseline time period measurement. */
  baselineTimePeriodAmount?: string;
  /** The numeric value for the comparison time period measurement. */
  comparisonTimePeriodAmount?: string;
  /** The calculated difference between ComparisonTimePeriodAmount and BaselineTimePeriodAmount. */
  difference?: string;
  /** The unit of measurement applicable to all numeric values in this comparison. */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comparisonMetricValueSchema: Schema<ComparisonMetricValue> = s.object<ComparisonMetricValue>(
  {
    baselineTimePeriodAmount: s.optional(s.string()),
    comparisonTimePeriodAmount: s.optional(s.string()),
    difference: s.optional(s.string()),
    unit: s.optional(s.string()),
    _keysMap: {
      baselineTimePeriodAmount: "BaselineTimePeriodAmount",
      comparisonTimePeriodAmount: "ComparisonTimePeriodAmount",
      difference: "Difference",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
