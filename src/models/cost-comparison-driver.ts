import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonMetricValueSchema, type ComparisonMetricValue } from "./comparison-metric-value.js";
import { costDriverSchema, type CostDriver } from "./cost-driver.js";
import { expressionSchema, type Expression } from "./expression.js";

export type CostComparisonDriver = {
  costSelector?: Expression;
  /** A mapping of metric names to their comparison values. */
  metrics?: Record<string, ComparisonMetricValue>;
  /**
   * An array of cost drivers, each representing a cost difference between the baseline and
   * comparison time periods. Each entry also includes a metric delta (for example, usage change)
   * that contributed to the cost variance, along with the identifier and type of change.
   */
  costDrivers?: CostDriver[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costComparisonDriverSchema: Schema<CostComparisonDriver> = s.object<CostComparisonDriver>(
  {
    costSelector: s.optional(s.lazy(() => expressionSchema)),
    metrics: s.optional(
      s.record(
        s.string(),
        s.lazy(() => comparisonMetricValueSchema),
      ),
    ),
    costDrivers: s.optional(s.array(s.lazy(() => costDriverSchema))),
    _keysMap: {
      costSelector: "CostSelector",
      metrics: "Metrics",
      costDrivers: "CostDrivers",
    },
  },
  { additionalProperties: s.json() },
);
