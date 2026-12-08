import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The number of days of previous usage that Amazon Web Services considers when making the
 * recommendation.
 */
export const LookbackPeriodInDaysRightsizingRecommendationMetadata = {
  SevenDays: "SEVEN_DAYS",
  ThirtyDays: "THIRTY_DAYS",
  SixtyDays: "SIXTY_DAYS",
} as const;
export type LookbackPeriodInDaysRightsizingRecommendationMetadata =
  | (typeof LookbackPeriodInDaysRightsizingRecommendationMetadata)[keyof typeof LookbackPeriodInDaysRightsizingRecommendationMetadata]
  | (string & {});

export const lookbackPeriodInDaysRightsizingRecommendationMetadataSchema: EnumSchema<LookbackPeriodInDaysRightsizingRecommendationMetadata> =
  s.enumOf<LookbackPeriodInDaysRightsizingRecommendationMetadata>(
    LookbackPeriodInDaysRightsizingRecommendationMetadata,
  );
