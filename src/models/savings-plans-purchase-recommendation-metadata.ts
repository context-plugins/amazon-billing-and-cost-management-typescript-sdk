import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsPlansPurchaseRecommendationMetadata = {
  /** The unique identifier for the recommendation set. */
  recommendationId?: string;
  /** The timestamp that shows when the recommendations were generated. */
  generationTimestamp?: string;
  /** Additional metadata that might be applicable to the recommendation. */
  additionalMetadata?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansPurchaseRecommendationMetadataSchema: Schema<SavingsPlansPurchaseRecommendationMetadata> =
  s.object<SavingsPlansPurchaseRecommendationMetadata>(
    {
      recommendationId: s.optional(s.string()),
      generationTimestamp: s.optional(s.string()),
      additionalMetadata: s.optional(s.string()),
      _keysMap: {
        recommendationId: "RecommendationId",
        generationTimestamp: "GenerationTimestamp",
        additionalMetadata: "AdditionalMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
