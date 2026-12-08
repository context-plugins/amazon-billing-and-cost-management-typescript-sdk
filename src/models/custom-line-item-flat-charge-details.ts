import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomLineItemFlatChargeDetails = {
  /** The custom line item's fixed charge value in USD. */
  chargeValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customLineItemFlatChargeDetailsSchema: Schema<CustomLineItemFlatChargeDetails> =
  s.object<CustomLineItemFlatChargeDetails>(
    {
      chargeValue: s.float64(),
      _keysMap: {
        chargeValue: "ChargeValue",
      },
    },
    { additionalProperties: s.json() },
  );
