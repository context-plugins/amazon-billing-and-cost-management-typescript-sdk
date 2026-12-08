import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feesBreakdownAmountSchema, type FeesBreakdownAmount } from "./fees-breakdown-amount.js";

export type FeesBreakdown = {
  /** The list of fees information. */
  breakdown?: FeesBreakdownAmount[];
  /** The total amount of fees. */
  totalAmount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feesBreakdownSchema: Schema<FeesBreakdown> = s.object<FeesBreakdown>(
  {
    breakdown: s.optional(s.array(s.lazy(() => feesBreakdownAmountSchema))),
    totalAmount: s.optional(s.string()),
    _keysMap: {
      breakdown: "Breakdown",
      totalAmount: "TotalAmount",
    },
  },
  { additionalProperties: s.json() },
);
