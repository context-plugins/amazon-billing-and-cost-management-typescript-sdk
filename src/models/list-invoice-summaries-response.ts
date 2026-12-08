import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoiceSummarySchema, type InvoiceSummary } from "./invoice-summary.js";

export type ListInvoiceSummariesResponse = {
  /** List of key (summary level) invoice details without line item details. */
  invoiceSummaries: InvoiceSummary[];
  /** The token to use to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvoiceSummariesResponseSchema: Schema<ListInvoiceSummariesResponse> =
  s.object<ListInvoiceSummariesResponse>(
    {
      invoiceSummaries: s.array(s.lazy(() => invoiceSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        invoiceSummaries: "InvoiceSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
