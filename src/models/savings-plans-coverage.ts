import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import {
  savingsPlansCoverageDataSchema,
  type SavingsPlansCoverageData,
} from "./savings-plans-coverage-data.js";

export type SavingsPlansCoverage = {
  /** The attribute that applies to a specific Dimension. */
  attributes?: Record<string, string>;
  coverage?: SavingsPlansCoverageData;
  timePeriod?: DateInterval;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansCoverageSchema: Schema<SavingsPlansCoverage> = s.object<SavingsPlansCoverage>(
  {
    attributes: s.optional(s.record(s.string(), s.string())),
    coverage: s.optional(s.lazy(() => savingsPlansCoverageDataSchema)),
    timePeriod: s.optional(s.lazy(() => dateIntervalSchema)),
    _keysMap: {
      attributes: "Attributes",
      coverage: "Coverage",
      timePeriod: "TimePeriod",
    },
  },
  { additionalProperties: s.json() },
);
