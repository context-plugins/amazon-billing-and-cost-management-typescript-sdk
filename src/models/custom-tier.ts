import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomTier = {
  /** The inclusive start of the usage range that this tier applies to. */
  beginRangeInclusive: number;
  /**
   * The exclusive end of the usage range that this tier applies to. If you don't specify a value,
   * this tier applies to all usage that is greater than or equal to BeginRangeInclusive.
   */
  endRangeExclusive?: number;
  /** The rate that's applied to the usage that falls within this tier. */
  rateValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customTierSchema: Schema<CustomTier> = s.object<CustomTier>(
  {
    beginRangeInclusive: s.float64(),
    endRangeExclusive: s.optional(s.float64()),
    rateValue: s.float64(),
    _keysMap: {
      beginRangeInclusive: "BeginRangeInclusive",
      endRangeExclusive: "EndRangeExclusive",
      rateValue: "RateValue",
    },
  },
  { additionalProperties: s.json() },
);
