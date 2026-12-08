import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnomalyScore = {
  /** The maximum score that's observed during the AnomalyDateInterval. */
  maxScore: number;
  /** The last observed score. */
  currentScore: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalyScoreSchema: Schema<AnomalyScore> = s.object<AnomalyScore>(
  {
    maxScore: s.float64(),
    currentScore: s.float64(),
    _keysMap: {
      maxScore: "MaxScore",
      currentScore: "CurrentScore",
    },
  },
  { additionalProperties: s.json() },
);
