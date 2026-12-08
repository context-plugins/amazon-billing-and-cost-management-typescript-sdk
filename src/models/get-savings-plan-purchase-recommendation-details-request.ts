import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSavingsPlanPurchaseRecommendationDetailsRequest = {
  /** The ID that is associated with the Savings Plan recommendation. */
  recommendationDetailId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSavingsPlanPurchaseRecommendationDetailsRequestSchema: Schema<GetSavingsPlanPurchaseRecommendationDetailsRequest> =
  s.object<GetSavingsPlanPurchaseRecommendationDetailsRequest>(
    {
      recommendationDetailId: s.string(),
      _keysMap: {
        recommendationDetailId: "RecommendationDetailId",
      },
    },
    { additionalProperties: s.json() },
  );
