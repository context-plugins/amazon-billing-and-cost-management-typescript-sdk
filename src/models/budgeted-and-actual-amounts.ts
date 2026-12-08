import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spendSchema, type Spend } from "./spend.js";
import { timePeriodSchema, type TimePeriod } from "./time-period.js";

export type BudgetedAndActualAmounts = {
  budgetedAmount?: Spend;
  actualAmount?: Spend;
  timePeriod?: TimePeriod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetedAndActualAmountsSchema: Schema<BudgetedAndActualAmounts> =
  s.object<BudgetedAndActualAmounts>(
    {
      budgetedAmount: s.optional(s.lazy(() => spendSchema)),
      actualAmount: s.optional(s.lazy(() => spendSchema)),
      timePeriod: s.optional(s.lazy(() => timePeriodSchema)),
      _keysMap: {
        budgetedAmount: "BudgetedAmount",
        actualAmount: "ActualAmount",
        timePeriod: "TimePeriod",
      },
    },
    { additionalProperties: s.json() },
  );
