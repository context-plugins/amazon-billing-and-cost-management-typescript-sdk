import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Amount = {
  /** The ISO 4217 currency code for the amount (for example, USD). */
  currencyCode: string;
  /**
   * The amount as a decimal string (for example, "743.21"). Negative values represent credits that
   * reduce a bill.
   */
  currencyAmount: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amountSchema: Schema<Amount> = s.object<Amount>(
  {
    currencyCode: s.string(),
    currencyAmount: s.string(),
  },
  { additionalProperties: s.json() },
);
