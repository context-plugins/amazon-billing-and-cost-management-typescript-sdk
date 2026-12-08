import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The lookback period in days that's used to generate the recommendation. */
export const LookbackPeriodInDaysSavingsPlansPurchaseRecommendation = {
  SevenDays: "SEVEN_DAYS",
  ThirtyDays: "THIRTY_DAYS",
  SixtyDays: "SIXTY_DAYS",
} as const;
export type LookbackPeriodInDaysSavingsPlansPurchaseRecommendation =
  | (typeof LookbackPeriodInDaysSavingsPlansPurchaseRecommendation)[keyof typeof LookbackPeriodInDaysSavingsPlansPurchaseRecommendation]
  | (string & {});

export const lookbackPeriodInDaysSavingsPlansPurchaseRecommendationSchema: EnumSchema<LookbackPeriodInDaysSavingsPlansPurchaseRecommendation> =
  s.enumOf<LookbackPeriodInDaysSavingsPlansPurchaseRecommendation>(
    LookbackPeriodInDaysSavingsPlansPurchaseRecommendation,
  );
