import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomLineItemPercentageChargeDetails = {
  /**
   * The custom line item's percentage value. This will be multiplied against the combined value of
   * its associated resources to determine its charge value.
   */
  percentageValue: number;
  /** A list of resource ARNs to associate to the percentage custom line item. */
  associatedValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customLineItemPercentageChargeDetailsSchema: Schema<CustomLineItemPercentageChargeDetails> =
  s.object<CustomLineItemPercentageChargeDetails>(
    {
      percentageValue: s.float64(),
      associatedValues: s.optional(s.array(s.string())),
      _keysMap: {
        percentageValue: "PercentageValue",
        associatedValues: "AssociatedValues",
      },
    },
    { additionalProperties: s.json() },
  );
