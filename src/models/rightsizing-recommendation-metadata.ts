import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lookbackPeriodInDaysRightsizingRecommendationMetadataSchema,
  type LookbackPeriodInDaysRightsizingRecommendationMetadata,
} from "./lookback-period-in-days-rightsizing-recommendation-metadata.js";

export type RightsizingRecommendationMetadata = {
  /** The ID for the recommendation. */
  recommendationId?: string;
  /** The timestamp for when Amazon Web Services made the recommendation. */
  generationTimestamp?: string;
  /**
   * The number of days of previous usage that Amazon Web Services considers when making the
   * recommendation.
   */
  lookbackPeriodInDays?: LookbackPeriodInDaysRightsizingRecommendationMetadata;
  /** Additional metadata that might be applicable to the recommendation. */
  additionalMetadata?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rightsizingRecommendationMetadataSchema: Schema<RightsizingRecommendationMetadata> =
  s.object<RightsizingRecommendationMetadata>(
    {
      recommendationId: s.optional(s.string()),
      generationTimestamp: s.optional(s.string()),
      lookbackPeriodInDays: s.optional(
        s.lazy(() => lookbackPeriodInDaysRightsizingRecommendationMetadataSchema),
      ),
      additionalMetadata: s.optional(s.string()),
      _keysMap: {
        recommendationId: "RecommendationId",
        generationTimestamp: "GenerationTimestamp",
        lookbackPeriodInDays: "LookbackPeriodInDays",
        additionalMetadata: "AdditionalMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
