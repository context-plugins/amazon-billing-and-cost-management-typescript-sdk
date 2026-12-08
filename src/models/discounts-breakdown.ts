import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  discountsBreakdownAmountSchema,
  type DiscountsBreakdownAmount,
} from "./discounts-breakdown-amount.js";

export type DiscountsBreakdown = {
  /** The list of discounts information. */
  breakdown?: DiscountsBreakdownAmount[];
  /** The discount's total amount. */
  totalAmount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discountsBreakdownSchema: Schema<DiscountsBreakdown> = s.object<DiscountsBreakdown>(
  {
    breakdown: s.optional(s.array(s.lazy(() => discountsBreakdownAmountSchema))),
    totalAmount: s.optional(s.string()),
    _keysMap: {
      breakdown: "Breakdown",
      totalAmount: "TotalAmount",
    },
  },
  { additionalProperties: s.json() },
);
