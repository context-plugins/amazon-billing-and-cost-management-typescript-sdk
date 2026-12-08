import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The savings plan recommendation term that's used to generate these recommendations. */
export const TermInYearsGetSavingsPlansPurchaseRecommendationRequest = {
  OneYear: "ONE_YEAR",
  ThreeYears: "THREE_YEARS",
} as const;
export type TermInYearsGetSavingsPlansPurchaseRecommendationRequest =
  | (typeof TermInYearsGetSavingsPlansPurchaseRecommendationRequest)[keyof typeof TermInYearsGetSavingsPlansPurchaseRecommendationRequest]
  | (string & {});

export const termInYearsGetSavingsPlansPurchaseRecommendationRequestSchema: EnumSchema<TermInYearsGetSavingsPlansPurchaseRecommendationRequest> =
  s.enumOf<TermInYearsGetSavingsPlansPurchaseRecommendationRequest>(
    TermInYearsGetSavingsPlansPurchaseRecommendationRequest,
  );
