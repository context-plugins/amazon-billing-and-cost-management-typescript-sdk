import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxesBreakdownAmountSchema, type TaxesBreakdownAmount } from "./taxes-breakdown-amount.js";

export type TaxesBreakdown = {
  /** A list of tax information. */
  breakdown?: TaxesBreakdownAmount[];
  /** The total amount for your taxes. */
  totalAmount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxesBreakdownSchema: Schema<TaxesBreakdown> = s.object<TaxesBreakdown>(
  {
    breakdown: s.optional(s.array(s.lazy(() => taxesBreakdownAmountSchema))),
    totalAmount: s.optional(s.string()),
    _keysMap: {
      breakdown: "Breakdown",
      totalAmount: "TotalAmount",
    },
  },
  { additionalProperties: s.json() },
);
