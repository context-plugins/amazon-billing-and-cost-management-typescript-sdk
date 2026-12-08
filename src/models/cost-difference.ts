import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costAmountSchema, type CostAmount } from "./cost-amount.js";

export type CostDifference = {
  historicalCost?: CostAmount;
  estimatedCost?: CostAmount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costDifferenceSchema: Schema<CostDifference> = s.object<CostDifference>(
  {
    historicalCost: s.optional(s.lazy(() => costAmountSchema)),
    estimatedCost: s.optional(s.lazy(() => costAmountSchema)),
  },
  { additionalProperties: s.json() },
);
