import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeesBreakdownAmount = {
  /** The list of fees information. */
  description?: string;
  /** The fee amount. */
  amount?: string;
  /** Details about the rate amount. */
  rate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feesBreakdownAmountSchema: Schema<FeesBreakdownAmount> = s.object<FeesBreakdownAmount>(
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
