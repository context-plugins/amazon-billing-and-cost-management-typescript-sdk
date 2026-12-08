import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonMetricValueSchema, type ComparisonMetricValue } from "./comparison-metric-value.js";

export type CostDriver = {
  /**
   * The category or classification of the cost driver. Values include: BUNDLED_DISCOUNT, CREDIT,
   * OUT_OF_CYCLE_CHARGE, REFUND, RECURRING_RESERVATION_FEE, RESERVATION_USAGE, RI_VOLUME_DISCOUNT,
   * SAVINGS_PLAN_USAGE, SAVINGS_PLAN_RECURRING_FEE, SUPPORT_FEE, TAX, UPFRONT_RESERVATION_FEE,
   * USAGE_CHANGE, COMMITMENT
   */
  type?: string;
  /** The specific identifier of the cost driver. */
  name?: string;
  /**
   * A mapping of metric names to their comparison values, measuring the impact of this cost driver.
   */
  metrics?: Record<string, ComparisonMetricValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costDriverSchema: Schema<CostDriver> = s.object<CostDriver>(
  {
    type: s.optional(s.string()),
    name: s.optional(s.string()),
    metrics: s.optional(
      s.record(
        s.string(),
        s.lazy(() => comparisonMetricValueSchema),
      ),
    ),
    _keysMap: {
      type: "Type",
      name: "Name",
      metrics: "Metrics",
    },
  },
  { additionalProperties: s.json() },
);
