import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingPeriod = {
  /** The four-digit year of the billing period. */
  year: number;
  /** The month of the billing period as an integer between 1 and 12. */
  month: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingPeriodSchema: Schema<BillingPeriod> = s.object<BillingPeriod>(
  {
    year: s.int(),
    month: s.int(),
  },
  { additionalProperties: s.json() },
);
