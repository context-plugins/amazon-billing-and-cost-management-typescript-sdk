import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { groupSchema, type Group } from "./group.js";
import { metricValueSchema, type MetricValue } from "./metric-value.js";

export type ResultByTime = {
  timePeriod?: DateInterval;
  /** The total amount of cost or usage accrued during the time period. */
  total?: Record<string, MetricValue>;
  /** The groups that this time period includes. */
  groups?: Group[];
  /** Determines whether the result is estimated. */
  estimated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultByTimeSchema: Schema<ResultByTime> = s.object<ResultByTime>(
  {
    timePeriod: s.optional(s.lazy(() => dateIntervalSchema)),
    total: s.optional(
      s.record(
        s.string(),
        s.lazy(() => metricValueSchema),
      ),
    ),
    groups: s.optional(s.array(s.lazy(() => groupSchema))),
    estimated: s.optional(s.boolean()),
    _keysMap: {
      timePeriod: "TimePeriod",
      total: "Total",
      groups: "Groups",
      estimated: "Estimated",
    },
  },
  { additionalProperties: s.json() },
);
