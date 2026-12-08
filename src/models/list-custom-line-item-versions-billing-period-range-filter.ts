import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCustomLineItemVersionsBillingPeriodRangeFilter = {
  /**
   * The inclusive start billing period that defines a billing period range where a custom line item
   * version is applied.
   */
  startBillingPeriod?: string;
  /**
   * The exclusive end billing period that defines a billing period range where a custom line item
   * version is applied.
   */
  endBillingPeriod?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomLineItemVersionsBillingPeriodRangeFilterSchema: Schema<ListCustomLineItemVersionsBillingPeriodRangeFilter> =
  s.object<ListCustomLineItemVersionsBillingPeriodRangeFilter>(
    {
      startBillingPeriod: s.optional(s.string()),
      endBillingPeriod: s.optional(s.string()),
      _keysMap: {
        startBillingPeriod: "StartBillingPeriod",
        endBillingPeriod: "EndBillingPeriod",
      },
    },
    { additionalProperties: s.json() },
  );
