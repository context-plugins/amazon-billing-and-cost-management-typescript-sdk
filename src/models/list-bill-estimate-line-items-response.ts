import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billEstimateLineItemSummarySchema,
  type BillEstimateLineItemSummary,
} from "./bill-estimate-line-item-summary.js";

export type ListBillEstimateLineItemsResponse = {
  /** The list of line items associated with the bill estimate. */
  items?: BillEstimateLineItemSummary[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimateLineItemsResponseSchema: Schema<ListBillEstimateLineItemsResponse> =
  s.object<ListBillEstimateLineItemsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billEstimateLineItemSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
