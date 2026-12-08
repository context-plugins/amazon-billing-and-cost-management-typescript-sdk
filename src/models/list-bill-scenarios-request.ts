import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterTimestampSchema, type FilterTimestamp } from "./filter-timestamp.js";
import { listBillScenariosFilterSchema, type ListBillScenariosFilter } from "./list-bill-scenarios-filter.js";

export type ListBillScenariosRequest = {
  /** Filters to apply to the list of bill scenarios. */
  filters?: ListBillScenariosFilter[];
  createdAtFilter?: FilterTimestamp;
  expiresAtFilter?: FilterTimestamp;
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillScenariosRequestSchema: Schema<ListBillScenariosRequest> =
  s.object<ListBillScenariosRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => listBillScenariosFilterSchema))),
      createdAtFilter: s.optional(s.lazy(() => filterTimestampSchema)),
      expiresAtFilter: s.optional(s.lazy(() => filterTimestampSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
