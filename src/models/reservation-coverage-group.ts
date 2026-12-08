import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageSchema, type Coverage } from "./coverage.js";

export type ReservationCoverageGroup = {
  /** The attributes for this group of reservations. */
  attributes?: Record<string, string>;
  coverage?: Coverage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationCoverageGroupSchema: Schema<ReservationCoverageGroup> =
  s.object<ReservationCoverageGroup>(
    {
      attributes: s.optional(s.record(s.string(), s.string())),
      coverage: s.optional(s.lazy(() => coverageSchema)),
      _keysMap: {
        attributes: "Attributes",
        coverage: "Coverage",
      },
    },
    { additionalProperties: s.json() },
  );
