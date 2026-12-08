import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiscountsBreakdownAmount = {
  /** The list of discounts information. */
  description?: string;
  /** The discounted amount. */
  amount?: string;
  /** The details for the discount rate.. */
  rate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discountsBreakdownAmountSchema: Schema<DiscountsBreakdownAmount> =
  s.object<DiscountsBreakdownAmount>(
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
