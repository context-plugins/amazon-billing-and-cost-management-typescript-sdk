import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxesBreakdownAmount = {
  /** The details of the taxes. */
  description?: string;
  /** The tax amount. */
  amount?: string;
  /** The details of the tax rate. */
  rate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxesBreakdownAmountSchema: Schema<TaxesBreakdownAmount> = s.object<TaxesBreakdownAmount>(
  {
    description: s.optional(s.string()),
    amount: s.optional(s.string()),
    rate: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      amount: "Amount",
      rate: "Rate",
    },
  },
  { additionalProperties: s.json() },
);
