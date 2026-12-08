import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { orderBySchema, type OrderBy } from "./order-by.js";

export type ListRecommendationsRequest = {
  filter?: Filter;
  orderBy?: OrderBy;
  /**
   * List of all recommendations for a resource, or a single recommendation if de-duped by
   * resourceId.
   */
  includeAllRecommendations?: string;
  /** The maximum number of recommendations that are returned for the request. */
  maxResults?: number;
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendationsRequestSchema: Schema<ListRecommendationsRequest> =
  s.object<ListRecommendationsRequest>(
    {
      filter: s.optional(s.lazy(() => filterSchema)),
      orderBy: s.optional(s.lazy(() => orderBySchema)),
      includeAllRecommendations: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
