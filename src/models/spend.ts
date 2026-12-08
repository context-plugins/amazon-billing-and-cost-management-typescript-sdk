import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Spend = {
  /**
   * The cost or usage amount that's associated with a budget forecast, actual spend, or budget
   * threshold.
   */
  amount: string;
  /**
   * The unit of measurement that's used for the budget forecast, actual spend, or budget threshold.
   */
  unit: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spendSchema: Schema<Spend> = s.object<Spend>(
  {
    amount: s.string(),
    unit: s.string(),
    _keysMap: {
      amount: "Amount",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
