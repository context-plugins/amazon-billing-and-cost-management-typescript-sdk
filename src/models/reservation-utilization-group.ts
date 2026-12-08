import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationAggregatesSchema, type ReservationAggregates } from "./reservation-aggregates.js";

export type ReservationUtilizationGroup = {
  /** The key for a specific reservation attribute. */
  key?: string;
  /** The value of a specific reservation attribute. */
  value?: string;
  /** The attributes for this group of reservations. */
  attributes?: Record<string, string>;
  utilization?: ReservationAggregates;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationUtilizationGroupSchema: Schema<ReservationUtilizationGroup> =
  s.object<ReservationUtilizationGroup>(
    {
      key: s.optional(s.string()),
      value: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      utilization: s.optional(s.lazy(() => reservationAggregatesSchema)),
      _keysMap: {
        key: "Key",
        value: "Value",
        attributes: "Attributes",
        utilization: "Utilization",
      },
    },
    { additionalProperties: s.json() },
  );
