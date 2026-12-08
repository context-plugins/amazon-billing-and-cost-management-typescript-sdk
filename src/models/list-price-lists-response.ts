import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceListSchema, type PriceList } from "./price-list.js";

export type ListPriceListsResponse = {
  /** The type of price list references that match your request. */
  priceLists?: PriceList[];
  /** The pagination token that indicates the next set of results to retrieve. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPriceListsResponseSchema: Schema<ListPriceListsResponse> = s.object<ListPriceListsResponse>(
  {
    priceLists: s.optional(s.array(s.lazy(() => priceListSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      priceLists: "PriceLists",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
