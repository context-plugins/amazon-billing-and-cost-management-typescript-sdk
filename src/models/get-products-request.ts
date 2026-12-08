import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiPricingFilterSchema, type ApiPricingFilter } from "./api-pricing-filter.js";

export type GetProductsRequest = {
  /** The code for the service whose products you want to retrieve. */
  serviceCode: string;
  /**
   * The list of filters that limit the returned products. only products that match all filters are
   * returned.
   */
  filters?: ApiPricingFilter[];
  /** The format version that you want the response to be in. Valid values are: aws_v1 */
  formatVersion?: string;
  /** The pagination token that indicates the next set of results that you want to retrieve. */
  nextToken?: string;
  /** The maximum number of results to return in the response. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProductsRequestSchema: Schema<GetProductsRequest> = s.object<GetProductsRequest>(
  {
    serviceCode: s.string(),
    filters: s.optional(s.array(s.lazy(() => apiPricingFilterSchema))),
    formatVersion: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      serviceCode: "ServiceCode",
      filters: "Filters",
      formatVersion: "FormatVersion",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
