import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeLineItemFilterSchema, type AttributeLineItemFilter } from "./attribute-line-item-filter.js";
import {
  matchOptionLineItemFilterSchema,
  type MatchOptionLineItemFilter,
} from "./match-option-line-item-filter.js";
import { valueLineItemFilterSchema, type ValueLineItemFilter } from "./value-line-item-filter.js";

export type LineItemFilter = {
  /**
   * The attribute of the line item filter. This specifies what attribute that you can filter on.
   */
  attribute: AttributeLineItemFilter;
  /**
   * The match criteria of the line item filter. This parameter specifies whether not to include the
   * resource value from the billing group total cost.
   */
  matchOption: MatchOptionLineItemFilter;
  /**
   * The values of the line item filter. This specifies the values to filter on. Currently, you can
   * only exclude Savings Plans discounts.
   */
  values?: ValueLineItemFilter[];
  /** The values of the line item filter. This specifies the values to filter on. */
  attributeValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineItemFilterSchema: Schema<LineItemFilter> = s.object<LineItemFilter>(
  {
    attribute: attributeLineItemFilterSchema,
    matchOption: matchOptionLineItemFilterSchema,
    values: s.optional(s.array(s.lazy(() => valueLineItemFilterSchema))),
    attributeValues: s.optional(s.array(s.string())),
    _keysMap: {
      attribute: "Attribute",
      matchOption: "MatchOption",
      values: "Values",
      attributeValues: "AttributeValues",
    },
  },
  { additionalProperties: s.json() },
);
