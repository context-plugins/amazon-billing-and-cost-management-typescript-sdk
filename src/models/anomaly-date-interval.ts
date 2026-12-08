import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnomalyDateInterval = {
  /** The first date an anomaly was observed. */
  startDate: string;
  /** The last date an anomaly was observed. */
  endDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalyDateIntervalSchema: Schema<AnomalyDateInterval> = s.object<AnomalyDateInterval>(
  {
    startDate: s.string(),
    endDate: s.optional(s.string()),
    _keysMap: {
      startDate: "StartDate",
      endDate: "EndDate",
    },
  },
  { additionalProperties: s.json() },
);
