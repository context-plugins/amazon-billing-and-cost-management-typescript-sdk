import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listCustomLineItemVersionsFilterSchema,
  type ListCustomLineItemVersionsFilter,
} from "./list-custom-line-item-versions-filter.js";

export type ListCustomLineItemVersionsRequest = {
  /** The Amazon Resource Name (ARN) for the custom line item. */
  arn: string;
  /** The maximum number of custom line item versions to retrieve. */
  maxResults?: number;
  /** The pagination token that's used on subsequent calls to retrieve custom line item versions. */
  nextToken?: string;
  filters?: ListCustomLineItemVersionsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomLineItemVersionsRequestSchema: Schema<ListCustomLineItemVersionsRequest> =
  s.object<ListCustomLineItemVersionsRequest>(
    {
      arn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.lazy(() => listCustomLineItemVersionsFilterSchema)),
      _keysMap: {
        arn: "Arn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
