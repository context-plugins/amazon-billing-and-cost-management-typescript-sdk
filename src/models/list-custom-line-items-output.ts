import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customLineItemListElementSchema,
  type CustomLineItemListElement,
} from "./custom-line-item-list-element.js";

export type ListCustomLineItemsOutput = {
  /** A list of FreeFormLineItemListElements received. */
  customLineItems?: CustomLineItemListElement[];
  /** The pagination token that's used on subsequent calls to get custom line items (FFLIs). */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomLineItemsOutputSchema: Schema<ListCustomLineItemsOutput> =
  s.object<ListCustomLineItemsOutput>(
    {
      customLineItems: s.optional(s.array(s.lazy(() => customLineItemListElementSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        customLineItems: "CustomLineItems",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
