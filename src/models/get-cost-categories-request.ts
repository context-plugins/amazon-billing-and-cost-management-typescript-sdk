import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import { sortDefinitionSchema, type SortDefinition } from "./sort-definition.js";

export type GetCostCategoriesRequest = {
  /**
   * The value that you want to search the filter values for. If you don't specify a
   * CostCategoryName, SearchString is used to filter cost category names that match the
   * SearchString pattern. If you specify a CostCategoryName, SearchString is used to filter cost
   * category values that match the SearchString pattern.
   */
  searchString?: string;
  timePeriod: DateInterval;
  costCategoryName?: string;
  filter?: Expression;
  /**
   * The value that you sort the data by. The key represents the cost and usage metrics. The
   * following values are supported: BlendedCost UnblendedCost AmortizedCost NetAmortizedCost
   * NetUnblendedCost UsageQuantity NormalizedUsageAmount The supported key values for the SortOrder
   * value are ASCENDING and DESCENDING. When you use the SortBy value, the NextPageToken and
   * SearchString key values aren't supported.
   */
  sortBy?: SortDefinition[];
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a specific billing view. The ARN is
   * used to specify which particular billing view you want to interact with or retrieve information
   * from when making API calls related to Amazon Web Services Billing and Cost Management features.
   * The BillingViewArn can be retrieved by calling the ListBillingViews API.
   */
  billingViewArn?: string;
  /**
   * This field is only used when the SortBy value is provided in the request. The maximum number of
   * objects that are returned for this request. If MaxResults isn't specified with the SortBy
   * value, the request returns 1000 results as the default value for this parameter. For
   * GetCostCategories, MaxResults has an upper quota of 1000.
   */
  maxResults?: number;
  /**
   * If the number of objects that are still available for retrieval exceeds the quota, Amazon Web
   * Services returns a NextPageToken value in the response. To retrieve the next batch of objects,
   * provide the NextPageToken from the previous call in your next request.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostCategoriesRequestSchema: Schema<GetCostCategoriesRequest> =
  s.object<GetCostCategoriesRequest>(
    {
      searchString: s.optional(s.string()),
      timePeriod: dateIntervalSchema,
      costCategoryName: s.optional(s.string()),
      filter: s.optional(s.lazy(() => expressionSchema)),
      sortBy: s.optional(s.array(s.lazy(() => sortDefinitionSchema))),
      billingViewArn: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        searchString: "SearchString",
        timePeriod: "TimePeriod",
        costCategoryName: "CostCategoryName",
        filter: "Filter",
        sortBy: "SortBy",
        billingViewArn: "BillingViewArn",
        maxResults: "MaxResults",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
