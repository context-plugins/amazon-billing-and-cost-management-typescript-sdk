import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPriceListsRequest = {
  /**
   * The service code or the Savings Plans service code for the attributes that you want to
   * retrieve. For example, to get the list of applicable Amazon EC2 price lists, use AmazonEC2. For
   * a full list of service codes containing On-Demand and Reserved Instance (RI) pricing, use the
   * DescribeServices API. To retrieve the Reserved Instance and Compute Savings Plans price lists,
   * use ComputeSavingsPlans. To retrieve Machine Learning Savings Plans price lists, use
   * MachineLearningSavingsPlans.
   */
  serviceCode: string;
  /** The date that the Price List file prices are effective from. */
  effectiveDate: Date;
  /**
   * This is used to filter the Price List by Amazon Web Services Region. For example, to get the
   * price list only for the US East (N. Virginia) Region, use us-east-1. If nothing is specified,
   * you retrieve price lists for all applicable Regions. The available RegionCode list can be
   * retrieved from GetAttributeValues API.
   */
  regionCode?: string;
  /**
   * The three alphabetical character ISO-4217 currency code that the Price List files are
   * denominated in.
   */
  currencyCode: string;
  /** The pagination token that indicates the next set of results that you want to retrieve. */
  nextToken?: string;
  /** The maximum number of results to return in the response. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPriceListsRequestSchema: Schema<ListPriceListsRequest> = s.object<ListPriceListsRequest>(
  {
    serviceCode: s.string(),
    effectiveDate: s.dateTime(),
    regionCode: s.optional(s.string()),
    currencyCode: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      serviceCode: "ServiceCode",
      effectiveDate: "EffectiveDate",
      regionCode: "RegionCode",
      currencyCode: "CurrencyCode",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
