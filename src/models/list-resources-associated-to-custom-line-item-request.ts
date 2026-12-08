import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listResourcesAssociatedToCustomLineItemFilterSchema,
  type ListResourcesAssociatedToCustomLineItemFilter,
} from "./list-resources-associated-to-custom-line-item-filter.js";

export type ListResourcesAssociatedToCustomLineItemRequest = {
  /** The billing period for which the resource associations will be listed. */
  billingPeriod?: string;
  /** The ARN of the custom line item for which the resource associations will be listed. */
  arn: string;
  /** (Optional) The maximum number of resource associations to be retrieved. */
  maxResults?: number;
  /** (Optional) The pagination token that's returned by a previous request. */
  nextToken?: string;
  filters?: ListResourcesAssociatedToCustomLineItemFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourcesAssociatedToCustomLineItemRequestSchema: Schema<ListResourcesAssociatedToCustomLineItemRequest> =
  s.object<ListResourcesAssociatedToCustomLineItemRequest>(
    {
      billingPeriod: s.optional(s.string()),
      arn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.lazy(() => listResourcesAssociatedToCustomLineItemFilterSchema)),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        arn: "Arn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
