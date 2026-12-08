import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReservationPurchaseRecommendationMetadata = {
  /** The ID for the recommendation. */
  recommendationId?: string;
  /** The timestamp for when Amazon Web Services made the recommendation. */
  generationTimestamp?: string;
  /** Additional metadata that might be applicable to the recommendation. */
  additionalMetadata?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationPurchaseRecommendationMetadataSchema: Schema<ReservationPurchaseRecommendationMetadata> =
  s.object<ReservationPurchaseRecommendationMetadata>(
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
