import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCustomLineItemPercentageChargeDetails = {
  /**
   * The custom line item's percentage value. This will be multiplied against the combined value of
   * its associated resources to determine its charge value.
   */
  percentageValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomLineItemPercentageChargeDetailsSchema: Schema<ListCustomLineItemPercentageChargeDetails> =
  s.object<ListCustomLineItemPercentageChargeDetails>(
    {
      percentageValue: s.float64(),
      _keysMap: {
        percentageValue: "PercentageValue",
      },
    },
    { additionalProperties: s.json() },
  );
