import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricsByTimeSchema, type MetricsByTime } from "./metrics-by-time.js";

export type EfficiencyMetricsByGroup = {
  /**
   * A list of time-series data points containing efficiency metrics for this group. Each data point
   * includes an efficiency score, estimated savings, spending, and a timestamp corresponding to the
   * specified granularity. This field is null when efficiency metrics cannot be calculated for the
   * group, in which case the message field provides an explanation.
   */
  metricsByTime?: MetricsByTime[];
  /**
   * The value of the grouping dimension for this set of metrics. For example, if grouped by account
   * ID, this field contains the account ID. If no grouping is specified, this field is empty.
   */
  group?: string;
  /**
   * An explanation of why efficiency metrics could not be calculated for this group when the
   * metricsByTime field is null. Common reasons include insufficient or inconclusive cost and usage
   * data during the specified time period. This field is null or empty when metrics are
   * successfully calculated.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const efficiencyMetricsByGroupSchema: Schema<EfficiencyMetricsByGroup> =
  s.object<EfficiencyMetricsByGroup>(
    {
      metricsByTime: s.optional(s.array(s.lazy(() => metricsByTimeSchema))),
      group: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
