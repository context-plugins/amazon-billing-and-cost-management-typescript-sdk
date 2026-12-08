import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { freetierExpressionSchema, type FreetierExpression } from "./freetier-expression.js";

export type GetFreeTierUsageRequest = {
  filter?: FreetierExpression;
  /**
   * The maximum number of results to return in the response. MaxResults means that there can be up
   * to the specified number of values, but there might be fewer results based on your filters.
   */
  maxResults?: number;
  /** The pagination token that indicates the next set of results to retrieve. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFreeTierUsageRequestSchema: Schema<GetFreeTierUsageRequest> =
  s.object<GetFreeTierUsageRequest>(
    {
      filter: s.optional(s.lazy(() => freetierExpressionSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
