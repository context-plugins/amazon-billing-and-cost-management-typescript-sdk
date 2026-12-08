import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetSchema, type Budget } from "./budget.js";

export type DescribeBudgetResponse = {
  budget?: Budget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetResponseSchema: Schema<DescribeBudgetResponse> = s.object<DescribeBudgetResponse>(
  {
    budget: s.optional(s.lazy(() => budgetSchema)),
    _keysMap: {
      budget: "Budget",
    },
  },
  { additionalProperties: s.json() },
);
