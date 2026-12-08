import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The lookback period that's used to generate the recommendation. */
export const LookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequest = {
  SevenDays: "SEVEN_DAYS",
  ThirtyDays: "THIRTY_DAYS",
  SixtyDays: "SIXTY_DAYS",
} as const;
export type LookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequest =
  | (typeof LookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequest)[keyof typeof LookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequest]
  | (string & {});

export const lookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequestSchema: EnumSchema<LookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequest> =
  s.enumOf<LookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequest>(
    LookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequest,
  );
