import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomLineItemBillingPeriodRange = {
  /**
   * The inclusive start billing period that defines a billing period range where a custom line is
   * applied.
   */
  inclusiveStartBillingPeriod: string;
  /**
   * The inclusive end billing period that defines a billing period range where a custom line is
   * applied.
   */
  exclusiveEndBillingPeriod?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customLineItemBillingPeriodRangeSchema: Schema<CustomLineItemBillingPeriodRange> =
  s.object<CustomLineItemBillingPeriodRange>(
    {
      inclusiveStartBillingPeriod: s.string(),
      exclusiveEndBillingPeriod: s.optional(s.string()),
      _keysMap: {
        inclusiveStartBillingPeriod: "InclusiveStartBillingPeriod",
        exclusiveEndBillingPeriod: "ExclusiveEndBillingPeriod",
      },
    },
    { additionalProperties: s.json() },
  );
