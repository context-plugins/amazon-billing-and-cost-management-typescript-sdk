import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverageHours = {
  /** The number of instance running hours that On-Demand Instances covered. */
  onDemandHours?: string;
  /** The number of instance running hours that reservations covered. */
  reservedHours?: string;
  /** The total instance usage, in hours. */
  totalRunningHours?: string;
  /** The percentage of instance hours that a reservation covered. */
  coverageHoursPercentage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageHoursSchema: Schema<CoverageHours> = s.object<CoverageHours>(
  {
    onDemandHours: s.optional(s.string()),
    reservedHours: s.optional(s.string()),
    totalRunningHours: s.optional(s.string()),
    coverageHoursPercentage: s.optional(s.string()),
    _keysMap: {
      onDemandHours: "OnDemandHours",
      reservedHours: "ReservedHours",
      totalRunningHours: "TotalRunningHours",
      coverageHoursPercentage: "CoverageHoursPercentage",
    },
  },
  { additionalProperties: s.json() },
);
