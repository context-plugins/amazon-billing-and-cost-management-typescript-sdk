import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetProductsResponse = {
  /** The format version of the response. For example, aws_v1. */
  formatVersion?: string;
  /**
   * The list of products that match your filters. The list contains both the product metadata and
   * the price information.
   */
  priceList?: string[];
  /** The pagination token that indicates the next set of results to retrieve. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProductsResponseSchema: Schema<GetProductsResponse> = s.object<GetProductsResponse>(
  {
    formatVersion: s.optional(s.string()),
    priceList: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
    _keysMap: {
      formatVersion: "FormatVersion",
      priceList: "PriceList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
