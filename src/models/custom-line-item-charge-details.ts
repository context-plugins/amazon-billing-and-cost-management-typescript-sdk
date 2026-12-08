import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customLineItemFlatChargeDetailsSchema,
  type CustomLineItemFlatChargeDetails,
} from "./custom-line-item-flat-charge-details.js";
import {
  customLineItemPercentageChargeDetailsSchema,
  type CustomLineItemPercentageChargeDetails,
} from "./custom-line-item-percentage-charge-details.js";
import { lineItemFilterSchema, type LineItemFilter } from "./line-item-filter.js";
import { typeCreditSchema, type TypeCredit } from "./type-credit.js";

export type CustomLineItemChargeDetails = {
  flat?: CustomLineItemFlatChargeDetails;
  percentage?: CustomLineItemPercentageChargeDetails;
  /** The type of the custom line item that indicates whether the charge is a fee or credit. */
  type: TypeCredit;
  /** A representation of the line item filter. */
  lineItemFilters?: LineItemFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customLineItemChargeDetailsSchema: Schema<CustomLineItemChargeDetails> =
  s.object<CustomLineItemChargeDetails>(
    {
      flat: s.optional(s.lazy(() => customLineItemFlatChargeDetailsSchema)),
      percentage: s.optional(s.lazy(() => customLineItemPercentageChargeDetailsSchema)),
      type: typeCreditSchema,
      lineItemFilters: s.optional(s.array(s.lazy(() => lineItemFilterSchema))),
      _keysMap: {
        flat: "Flat",
        percentage: "Percentage",
        type: "Type",
        lineItemFilters: "LineItemFilters",
      },
    },
    { additionalProperties: s.json() },
  );
