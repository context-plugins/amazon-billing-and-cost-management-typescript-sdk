import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRecommendationRequest = {
  /** The ID for the recommendation. */
  recommendationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommendationRequestSchema: Schema<GetRecommendationRequest> =
  s.object<GetRecommendationRequest>(
    {
      recommendationId: s.string(),
    },
    { additionalProperties: s.json() },
  );
