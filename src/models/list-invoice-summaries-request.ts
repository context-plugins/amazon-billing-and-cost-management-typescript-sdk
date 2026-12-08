import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoiceSummariesFilterSchema, type InvoiceSummariesFilter } from "./invoice-summaries-filter.js";
import {
  invoiceSummariesSelectorSchema,
  type InvoiceSummariesSelector,
} from "./invoice-summaries-selector.js";

export type ListInvoiceSummariesRequest = {
  selector: InvoiceSummariesSelector;
  filter?: InvoiceSummariesFilter;
  /** The token for the next set of results. (You received this token from a previous call.) */
  nextToken?: string;
  /** The maximum number of invoice summaries a paginated response can contain. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvoiceSummariesRequestSchema: Schema<ListInvoiceSummariesRequest> =
  s.object<ListInvoiceSummariesRequest>(
    {
      selector: invoiceSummariesSelectorSchema,
      filter: s.optional(s.lazy(() => invoiceSummariesFilterSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        selector: "Selector",
        filter: "Filter",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
