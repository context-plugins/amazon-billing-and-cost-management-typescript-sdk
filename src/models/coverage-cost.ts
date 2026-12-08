import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverageCost = {
  /** How much an On-Demand Instance costs. */
  onDemandCost?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageCostSchema: Schema<CoverageCost> = s.object<CoverageCost>(
  {
    onDemandCost: s.optional(s.string()),
    _keysMap: {
      onDemandCost: "OnDemandCost",
    },
  },
  { additionalProperties: s.json() },
);
