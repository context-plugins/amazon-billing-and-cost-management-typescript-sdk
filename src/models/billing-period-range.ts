import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingPeriodRange = {
  /**
   * The inclusive start billing period that defines a billing period range for the margin summary.
   */
  inclusiveStartBillingPeriod: string;
  /**
   * The exclusive end billing period that defines a billing period range for the margin summary.
   * For example, if you choose a billing period that starts in October 2023 and ends in December
   * 2023, the margin summary will only include data from October 2023 and November 2023.
   */
  exclusiveEndBillingPeriod: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingPeriodRangeSchema: Schema<BillingPeriodRange> = s.object<BillingPeriodRange>(
  {
    inclusiveStartBillingPeriod: s.string(),
    exclusiveEndBillingPeriod: s.string(),
    _keysMap: {
      inclusiveStartBillingPeriod: "InclusiveStartBillingPeriod",
      exclusiveEndBillingPeriod: "ExclusiveEndBillingPeriod",
    },
  },
  { additionalProperties: s.json() },
);
