import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute of the line item filter. This specifies what attribute that you can filter on. */
export const AttributeLineItemFilter = {
  LineItemType: "LINE_ITEM_TYPE",
  Service: "SERVICE",
} as const;
export type AttributeLineItemFilter =
  | (typeof AttributeLineItemFilter)[keyof typeof AttributeLineItemFilter]
  | (string & {});

export const attributeLineItemFilterSchema: EnumSchema<AttributeLineItemFilter> =
  s.enumOf<AttributeLineItemFilter>(AttributeLineItemFilter);
