import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Savings Plans recommendation term in years. It's used to generate the recommendation. */
export const TermInYearsSavingsPlansPurchaseRecommendation = {
  OneYear: "ONE_YEAR",
  ThreeYears: "THREE_YEARS",
} as const;
export type TermInYearsSavingsPlansPurchaseRecommendation =
  | (typeof TermInYearsSavingsPlansPurchaseRecommendation)[keyof typeof TermInYearsSavingsPlansPurchaseRecommendation]
  | (string & {});

export const termInYearsSavingsPlansPurchaseRecommendationSchema: EnumSchema<TermInYearsSavingsPlansPurchaseRecommendation> =
  s.enumOf<TermInYearsSavingsPlansPurchaseRecommendation>(TermInYearsSavingsPlansPurchaseRecommendation);
