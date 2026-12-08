import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { discountsBreakdownSchema, type DiscountsBreakdown } from "./discounts-breakdown.js";
import { feesBreakdownSchema, type FeesBreakdown } from "./fees-breakdown.js";
import { taxesBreakdownSchema, type TaxesBreakdown } from "./taxes-breakdown.js";

export type AmountBreakdown = {
  /** The total of a set of the breakdown. */
  subTotalAmount?: string;
  discounts?: DiscountsBreakdown;
  taxes?: TaxesBreakdown;
  fees?: FeesBreakdown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amountBreakdownSchema: Schema<AmountBreakdown> = s.object<AmountBreakdown>(
  {
    subTotalAmount: s.optional(s.string()),
    discounts: s.optional(s.lazy(() => discountsBreakdownSchema)),
    taxes: s.optional(s.lazy(() => taxesBreakdownSchema)),
    fees: s.optional(s.lazy(() => feesBreakdownSchema)),
    _keysMap: {
      subTotalAmount: "SubTotalAmount",
      discounts: "Discounts",
      taxes: "Taxes",
      fees: "Fees",
    },
  },
  { additionalProperties: s.json() },
);
