import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendedActionSchema, type RecommendedAction } from "./recommended-action.js";

export type ListRecommendedActionsResponse = {
  /** The list of recommended actions that satisfy the filter criteria. */
  recommendedActions: RecommendedAction[];
  /** The pagination token that indicates the next set of results that you want to retrieve. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendedActionsResponseSchema: Schema<ListRecommendedActionsResponse> =
  s.object<ListRecommendedActionsResponse>(
    {
      recommendedActions: s.array(s.lazy(() => recommendedActionSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
