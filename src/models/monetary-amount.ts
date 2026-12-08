import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MonetaryAmount = {
  /** The aggregated monetary amount of credits earned. */
  amount: number;
  /** The unit that the monetary amount is given in. @default "USD" */
  unit?: "USD";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monetaryAmountSchema: Schema<MonetaryAmount> = s.object<MonetaryAmount>(
  {
    amount: s.float64(),
    unit: s.defaulted(s.literal("USD"), "USD"),
  },
  { additionalProperties: s.json() },
);
