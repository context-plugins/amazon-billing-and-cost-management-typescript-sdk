import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricValueSchema, type MetricValue } from "./metric-value.js";

export type Group = {
  /** The keys that are included in this group. */
  keys?: string[];
  /** The metrics that are included in this group. */
  metrics?: Record<string, MetricValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSchema: Schema<Group> = s.object<Group>(
  {
    keys: s.optional(s.array(s.string())),
    metrics: s.optional(
      s.record(
        s.string(),
        s.lazy(() => metricValueSchema),
      ),
    ),
    _keysMap: {
      keys: "Keys",
      metrics: "Metrics",
    },
  },
  { additionalProperties: s.json() },
);
