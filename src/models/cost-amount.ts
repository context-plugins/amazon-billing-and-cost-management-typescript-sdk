import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencySchema, type Currency } from "./currency.js";

export type CostAmount = {
  /** The numeric value of the cost. */
  amount?: number;
  /** The currency code for the cost amount. */
  currency?: Currency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costAmountSchema: Schema<CostAmount> = s.object<CostAmount>(
  {
    amount: s.optional(s.float64()),
    currency: s.optional(s.lazy(() => currencySchema)),
  },
  { additionalProperties: s.json() },
);
