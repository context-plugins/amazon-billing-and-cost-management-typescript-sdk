import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterTimestampSchema, type FilterTimestamp } from "./filter-timestamp.js";
import {
  listWorkloadEstimatesFilterSchema,
  type ListWorkloadEstimatesFilter,
} from "./list-workload-estimates-filter.js";

export type ListWorkloadEstimatesRequest = {
  createdAtFilter?: FilterTimestamp;
  expiresAtFilter?: FilterTimestamp;
  /** Filters to apply to the list of workload estimates. */
  filters?: ListWorkloadEstimatesFilter[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkloadEstimatesRequestSchema: Schema<ListWorkloadEstimatesRequest> =
  s.object<ListWorkloadEstimatesRequest>(
    {
      createdAtFilter: s.optional(s.lazy(() => filterTimestampSchema)),
      expiresAtFilter: s.optional(s.lazy(() => filterTimestampSchema)),
      filters: s.optional(s.array(s.lazy(() => listWorkloadEstimatesFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
