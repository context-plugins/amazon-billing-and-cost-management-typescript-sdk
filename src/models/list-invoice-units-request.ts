import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filtersSchema, type Filters } from "./filters.js";

export type ListInvoiceUnitsRequest = {
  filters?: Filters;
  /** The next token used to indicate where the returned list should start from. */
  nextToken?: string;
  /** The maximum number of invoice units that can be returned. */
  maxResults?: number;
  /**
   * The state of an invoice unit at a specified time. You can see legacy invoice units that are
   * currently deleted if the AsOf time is set to before it was deleted. If an AsOf is not provided,
   * the default value is the current time.
   */
  asOf?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvoiceUnitsRequestSchema: Schema<ListInvoiceUnitsRequest> =
  s.object<ListInvoiceUnitsRequest>(
    {
      filters: s.optional(s.lazy(() => filtersSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      asOf: s.optional(s.dateTime()),
      _keysMap: {
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        asOf: "AsOf",
      },
    },
    { additionalProperties: s.json() },
  );
