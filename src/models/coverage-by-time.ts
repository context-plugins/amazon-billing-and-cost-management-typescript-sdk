import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageSchema, type Coverage } from "./coverage.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import {
  reservationCoverageGroupSchema,
  type ReservationCoverageGroup,
} from "./reservation-coverage-group.js";

export type CoverageByTime = {
  timePeriod?: DateInterval;
  /** The groups of instances that the reservation covered. */
  groups?: ReservationCoverageGroup[];
  total?: Coverage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageByTimeSchema: Schema<CoverageByTime> = s.object<CoverageByTime>(
  {
    timePeriod: s.optional(s.lazy(() => dateIntervalSchema)),
    groups: s.optional(s.array(s.lazy(() => reservationCoverageGroupSchema))),
    total: s.optional(s.lazy(() => coverageSchema)),
    _keysMap: {
      timePeriod: "TimePeriod",
      groups: "Groups",
      total: "Total",
    },
  },
  { additionalProperties: s.json() },
);
