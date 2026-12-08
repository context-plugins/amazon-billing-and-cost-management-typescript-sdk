import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageCostSchema, type CoverageCost } from "./coverage-cost.js";
import { coverageHoursSchema, type CoverageHours } from "./coverage-hours.js";
import { coverageNormalizedUnitsSchema, type CoverageNormalizedUnits } from "./coverage-normalized-units.js";

export type Coverage = {
  coverageHours?: CoverageHours;
  coverageNormalizedUnits?: CoverageNormalizedUnits;
  coverageCost?: CoverageCost;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageSchema: Schema<Coverage> = s.object<Coverage>(
  {
    coverageHours: s.optional(s.lazy(() => coverageHoursSchema)),
    coverageNormalizedUnits: s.optional(s.lazy(() => coverageNormalizedUnitsSchema)),
    coverageCost: s.optional(s.lazy(() => coverageCostSchema)),
    _keysMap: {
      coverageHours: "CoverageHours",
      coverageNormalizedUnits: "CoverageNormalizedUnits",
      coverageCost: "CoverageCost",
    },
  },
  { additionalProperties: s.json() },
);
