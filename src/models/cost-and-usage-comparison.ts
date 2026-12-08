import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonMetricValueSchema, type ComparisonMetricValue } from "./comparison-metric-value.js";
import { expressionSchema, type Expression } from "./expression.js";

export type CostAndUsageComparison = {
  costAndUsageSelector?: Expression;
  /** A mapping of metric names to their comparison values. */
  metrics?: Record<string, ComparisonMetricValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costAndUsageComparisonSchema: Schema<CostAndUsageComparison> = s.object<CostAndUsageComparison>(
  {
    costAndUsageSelector: s.optional(s.lazy(() => expressionSchema)),
    metrics: s.optional(
      s.record(
        s.string(),
        s.lazy(() => comparisonMetricValueSchema),
      ),
    ),
    _keysMap: {
      costAndUsageSelector: "CostAndUsageSelector",
      metrics: "Metrics",
    },
  },
  { additionalProperties: s.json() },
);
