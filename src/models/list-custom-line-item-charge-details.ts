import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineItemFilterSchema, type LineItemFilter } from "./line-item-filter.js";
import {
  listCustomLineItemFlatChargeDetailsSchema,
  type ListCustomLineItemFlatChargeDetails,
} from "./list-custom-line-item-flat-charge-details.js";
import {
  listCustomLineItemPercentageChargeDetailsSchema,
  type ListCustomLineItemPercentageChargeDetails,
} from "./list-custom-line-item-percentage-charge-details.js";
import { typeCreditSchema, type TypeCredit } from "./type-credit.js";

export type ListCustomLineItemChargeDetails = {
  flat?: ListCustomLineItemFlatChargeDetails;
  percentage?: ListCustomLineItemPercentageChargeDetails;
  /** The type of the custom line item that indicates whether the charge is a fee or credit. */
  type: TypeCredit;
  /** A representation of the line item filter. */
  lineItemFilters?: LineItemFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomLineItemChargeDetailsSchema: Schema<ListCustomLineItemChargeDetails> =
  s.object<ListCustomLineItemChargeDetails>(
    {
      flat: s.optional(s.lazy(() => listCustomLineItemFlatChargeDetailsSchema)),
      percentage: s.optional(s.lazy(() => listCustomLineItemPercentageChargeDetailsSchema)),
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
