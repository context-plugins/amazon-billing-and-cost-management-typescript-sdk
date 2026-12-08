import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requestFilterSchema, type RequestFilter } from "./request-filter.js";

export type ListRecommendedActionsRequest = {
  filter?: RequestFilter;
  /** The maximum number of results to return in the response. */
  maxResults?: number;
  /** The pagination token that indicates the next set of results that you want to retrieve. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendedActionsRequestSchema: Schema<ListRecommendedActionsRequest> =
  s.object<ListRecommendedActionsRequest>(
    {
      filter: s.optional(s.lazy(() => requestFilterSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
