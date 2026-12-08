import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCustomLineItemFlatChargeDetails = {
  /** The custom line item's new fixed charge value in USD. */
  chargeValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCustomLineItemFlatChargeDetailsSchema: Schema<UpdateCustomLineItemFlatChargeDetails> =
  s.object<UpdateCustomLineItemFlatChargeDetails>(
    {
      chargeValue: s.float64(),
      _keysMap: {
        chargeValue: "ChargeValue",
      },
    },
    { additionalProperties: s.json() },
  );
