import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type MemoryDbCluster = {
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryDbClusterSchema: Schema<MemoryDbCluster> = s.object<MemoryDbCluster>(
  {
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
