import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the recommendation generation. */
export const GenerationStatusListSavingsPlansPurchaseRecommendationGenerationRequest = {
  Succeeded: "SUCCEEDED",
  Processing: "PROCESSING",
  Failed: "FAILED",
} as const;
export type GenerationStatusListSavingsPlansPurchaseRecommendationGenerationRequest =
  | (typeof GenerationStatusListSavingsPlansPurchaseRecommendationGenerationRequest)[keyof typeof GenerationStatusListSavingsPlansPurchaseRecommendationGenerationRequest]
  | (string & {});

export const generationStatusListSavingsPlansPurchaseRecommendationGenerationRequestSchema: EnumSchema<GenerationStatusListSavingsPlansPurchaseRecommendationGenerationRequest> =
  s.enumOf<GenerationStatusListSavingsPlansPurchaseRecommendationGenerationRequest>(
    GenerationStatusListSavingsPlansPurchaseRecommendationGenerationRequest,
  );
