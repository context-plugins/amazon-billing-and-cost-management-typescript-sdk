import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How many days of previous usage that Amazon Web Services considers when making this
 * recommendation.
 */
export const LookbackPeriodInDaysReservationPurchaseRecommendation = {
  SevenDays: "SEVEN_DAYS",
  ThirtyDays: "THIRTY_DAYS",
  SixtyDays: "SIXTY_DAYS",
} as const;
export type LookbackPeriodInDaysReservationPurchaseRecommendation =
  | (typeof LookbackPeriodInDaysReservationPurchaseRecommendation)[keyof typeof LookbackPeriodInDaysReservationPurchaseRecommendation]
  | (string & {});

export const lookbackPeriodInDaysReservationPurchaseRecommendationSchema: EnumSchema<LookbackPeriodInDaysReservationPurchaseRecommendation> =
  s.enumOf<LookbackPeriodInDaysReservationPurchaseRecommendation>(
    LookbackPeriodInDaysReservationPurchaseRecommendation,
  );
