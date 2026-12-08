import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingViewSegmentTimeRange = {
  /** The inclusive start of the time range. This value can't be in the future. */
  beginDateInclusive?: string;
  /** The exclusive end of the time range. This value must be after beginDateInclusive. */
  endDateExclusive?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingViewSegmentTimeRangeSchema: Schema<BillingViewSegmentTimeRange> =
  s.object<BillingViewSegmentTimeRange>(
    {
      beginDateInclusive: s.optional(s.string()),
      endDateExclusive: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
