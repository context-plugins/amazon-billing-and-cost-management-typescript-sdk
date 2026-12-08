import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listBillEstimateLineItemsFilterSchema,
  type ListBillEstimateLineItemsFilter,
} from "./list-bill-estimate-line-items-filter.js";

export type ListBillEstimateLineItemsRequest = {
  /** The unique identifier of the bill estimate to list line items for. */
  billEstimateId: string;
  /** Filters to apply to the list of line items. */
  filters?: ListBillEstimateLineItemsFilter[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimateLineItemsRequestSchema: Schema<ListBillEstimateLineItemsRequest> =
  s.object<ListBillEstimateLineItemsRequest>(
    {
      billEstimateId: s.string(),
      filters: s.optional(s.array(s.lazy(() => listBillEstimateLineItemsFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
