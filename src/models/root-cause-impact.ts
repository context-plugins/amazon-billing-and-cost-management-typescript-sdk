import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RootCauseImpact = {
  /** The dollar amount that this root cause contributed to the anomaly's TotalImpact. */
  contribution: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rootCauseImpactSchema: Schema<RootCauseImpact> = s.object<RootCauseImpact>(
  {
    contribution: s.float64(),
    _keysMap: {
      contribution: "Contribution",
    },
  },
  { additionalProperties: s.json() },
);
