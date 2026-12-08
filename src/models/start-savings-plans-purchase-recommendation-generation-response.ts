import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartSavingsPlansPurchaseRecommendationGenerationResponse = {
  /** The ID for this specific recommendation. */
  recommendationId?: string;
  /** The start time of the recommendation generation. */
  generationStartedTime?: string;
  /** The estimated time for when the recommendation generation will complete. */
  estimatedCompletionTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSavingsPlansPurchaseRecommendationGenerationResponseSchema: Schema<StartSavingsPlansPurchaseRecommendationGenerationResponse> =
  s.object<StartSavingsPlansPurchaseRecommendationGenerationResponse>(
    {
      recommendationId: s.optional(s.string()),
      generationStartedTime: s.optional(s.string()),
      estimatedCompletionTime: s.optional(s.string()),
      _keysMap: {
        recommendationId: "RecommendationId",
        generationStartedTime: "GenerationStartedTime",
        estimatedCompletionTime: "EstimatedCompletionTime",
      },
    },
    { additionalProperties: s.json() },
  );
