import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricValue = {
  /** The actual number that represents the metric. */
  amount?: string;
  /** The unit that the metric is given in. */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricValueSchema: Schema<MetricValue> = s.object<MetricValue>(
  {
    amount: s.optional(s.string()),
    unit: s.optional(s.string()),
    _keysMap: {
      amount: "Amount",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
