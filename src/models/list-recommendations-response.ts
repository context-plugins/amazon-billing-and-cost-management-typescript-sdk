import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationSchema, type Recommendation } from "./recommendation.js";

export type ListRecommendationsResponse = {
  /** List of all savings recommendations. */
  items?: Recommendation[];
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendationsResponseSchema: Schema<ListRecommendationsResponse> =
  s.object<ListRecommendationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => recommendationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
