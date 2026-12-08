import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineItemFilterSchema, type LineItemFilter } from "./line-item-filter.js";
import {
  updateCustomLineItemFlatChargeDetailsSchema,
  type UpdateCustomLineItemFlatChargeDetails,
} from "./update-custom-line-item-flat-charge-details.js";
import {
  updateCustomLineItemPercentageChargeDetailsSchema,
  type UpdateCustomLineItemPercentageChargeDetails,
} from "./update-custom-line-item-percentage-charge-details.js";

export type UpdateCustomLineItemChargeDetails = {
  flat?: UpdateCustomLineItemFlatChargeDetails;
  percentage?: UpdateCustomLineItemPercentageChargeDetails;
  /** A representation of the line item filter. */
  lineItemFilters?: LineItemFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCustomLineItemChargeDetailsSchema: Schema<UpdateCustomLineItemChargeDetails> =
  s.object<UpdateCustomLineItemChargeDetails>(
    {
      flat: s.optional(s.lazy(() => updateCustomLineItemFlatChargeDetailsSchema)),
      percentage: s.optional(s.lazy(() => updateCustomLineItemPercentageChargeDetailsSchema)),
      lineItemFilters: s.optional(s.array(s.lazy(() => lineItemFilterSchema))),
      _keysMap: {
        flat: "Flat",
        percentage: "Percentage",
        lineItemFilters: "LineItemFilters",
      },
    },
    { additionalProperties: s.json() },
  );
