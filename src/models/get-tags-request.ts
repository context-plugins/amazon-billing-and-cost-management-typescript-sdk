import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import { sortDefinitionSchema, type SortDefinition } from "./sort-definition.js";

export type GetTagsRequest = {
  /** The value that you want to search for. */
  searchString?: string;
  timePeriod: DateInterval;
  /** The key of the tag that you want to return values for. */
  tagKey?: string;
  filter?: Expression;
  /**
   * The value that you want to sort the data by. The key represents cost and usage metrics. The
   * following values are supported: BlendedCost UnblendedCost AmortizedCost NetAmortizedCost
   * NetUnblendedCost UsageQuantity NormalizedUsageAmount The supported values for SortOrder are
   * ASCENDING and DESCENDING. When you use SortBy, NextPageToken and SearchString aren't supported.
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
   * This field is only used when SortBy is provided in the request. The maximum number of objects
   * that are returned for this request. If MaxResults isn't specified with SortBy, the request
   * returns 1000 results as the default value for this parameter. For GetTags, MaxResults has an
   * upper quota of 1000.
   */
  maxResults?: number;
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTagsRequestSchema: Schema<GetTagsRequest> = s.object<GetTagsRequest>(
  {
    searchString: s.optional(s.string()),
    timePeriod: dateIntervalSchema,
    tagKey: s.optional(s.string()),
    filter: s.optional(s.lazy(() => expressionSchema)),
    sortBy: s.optional(s.array(s.lazy(() => sortDefinitionSchema))),
    billingViewArn: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    nextPageToken: s.optional(s.string()),
    _keysMap: {
      searchString: "SearchString",
      timePeriod: "TimePeriod",
      tagKey: "TagKey",
      filter: "Filter",
      sortBy: "SortBy",
      billingViewArn: "BillingViewArn",
      maxResults: "MaxResults",
      nextPageToken: "NextPageToken",
    },
  },
  { additionalProperties: s.json() },
);
