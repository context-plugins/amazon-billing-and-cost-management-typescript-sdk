import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { reservationAggregatesSchema, type ReservationAggregates } from "./reservation-aggregates.js";
import {
  reservationUtilizationGroupSchema,
  type ReservationUtilizationGroup,
} from "./reservation-utilization-group.js";

export type UtilizationByTime = {
  timePeriod?: DateInterval;
  /** The groups that this utilization result uses. */
  groups?: ReservationUtilizationGroup[];
  total?: ReservationAggregates;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const utilizationByTimeSchema: Schema<UtilizationByTime> = s.object<UtilizationByTime>(
  {
    timePeriod: s.optional(s.lazy(() => dateIntervalSchema)),
    groups: s.optional(s.array(s.lazy(() => reservationUtilizationGroupSchema))),
    total: s.optional(s.lazy(() => reservationAggregatesSchema)),
    _keysMap: {
      timePeriod: "TimePeriod",
      groups: "Groups",
      total: "Total",
    },
  },
  { additionalProperties: s.json() },
);
