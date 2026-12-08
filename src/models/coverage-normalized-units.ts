import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverageNormalizedUnits = {
  /**
   * The number of normalized units that are covered by On-Demand Instances instead of a
   * reservation.
   */
  onDemandNormalizedUnits?: string;
  /** The number of normalized units that a reservation covers. */
  reservedNormalizedUnits?: string;
  /** The total number of normalized units that you used. */
  totalRunningNormalizedUnits?: string;
  /** The percentage of your used instance normalized units that a reservation covers. */
  coverageNormalizedUnitsPercentage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageNormalizedUnitsSchema: Schema<CoverageNormalizedUnits> =
  s.object<CoverageNormalizedUnits>(
    {
      onDemandNormalizedUnits: s.optional(s.string()),
      reservedNormalizedUnits: s.optional(s.string()),
      totalRunningNormalizedUnits: s.optional(s.string()),
      coverageNormalizedUnitsPercentage: s.optional(s.string()),
      _keysMap: {
        onDemandNormalizedUnits: "OnDemandNormalizedUnits",
        reservedNormalizedUnits: "ReservedNormalizedUnits",
        totalRunningNormalizedUnits: "TotalRunningNormalizedUnits",
        coverageNormalizedUnitsPercentage: "CoverageNormalizedUnitsPercentage",
      },
    },
    { additionalProperties: s.json() },
  );
