import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterTimestampSchema, type FilterTimestamp } from "./filter-timestamp.js";
import { listBillEstimatesFilterSchema, type ListBillEstimatesFilter } from "./list-bill-estimates-filter.js";

export type ListBillEstimatesRequest = {
  /** Filters to apply to the list of bill estimates. */
  filters?: ListBillEstimatesFilter[];
  createdAtFilter?: FilterTimestamp;
  expiresAtFilter?: FilterTimestamp;
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimatesRequestSchema: Schema<ListBillEstimatesRequest> =
  s.object<ListBillEstimatesRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => listBillEstimatesFilterSchema))),
      createdAtFilter: s.optional(s.lazy(() => filterTimestampSchema)),
      expiresAtFilter: s.optional(s.lazy(() => filterTimestampSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
