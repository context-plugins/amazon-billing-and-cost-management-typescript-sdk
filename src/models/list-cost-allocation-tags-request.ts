import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusListCostAllocationTagsRequestSchema,
  type StatusListCostAllocationTagsRequest,
} from "./status-list-cost-allocation-tags-request.js";
import {
  typeListCostAllocationTagsRequestSchema,
  type TypeListCostAllocationTagsRequest,
} from "./type-list-cost-allocation-tags-request.js";

export type ListCostAllocationTagsRequest = {
  /** The status of cost allocation tag keys that are returned for this request. */
  status?: StatusListCostAllocationTagsRequest;
  /** The list of cost allocation tag keys that are returned for this request. */
  tagKeys?: string[];
  /**
   * The type of CostAllocationTag object that are returned for this request. The AWSGenerated type
   * tags are tags that Amazon Web Services defines and applies to support Amazon Web Services
   * resources for cost allocation purposes. The UserDefined type tags are tags that you define,
   * create, and apply to resources.
   */
  type?: TypeListCostAllocationTagsRequest;
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /**
   * The maximum number of objects that are returned for this request. By default, the request
   * returns 100 results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCostAllocationTagsRequestSchema: Schema<ListCostAllocationTagsRequest> =
  s.object<ListCostAllocationTagsRequest>(
    {
      status: s.optional(s.lazy(() => statusListCostAllocationTagsRequestSchema)),
      tagKeys: s.optional(s.array(s.string())),
      type: s.optional(s.lazy(() => typeListCostAllocationTagsRequestSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        status: "Status",
        tagKeys: "TagKeys",
        type: "Type",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
