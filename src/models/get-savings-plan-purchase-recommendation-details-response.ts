import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendationDetailDataSchema,
  type RecommendationDetailData,
} from "./recommendation-detail-data.js";

export type GetSavingsPlanPurchaseRecommendationDetailsResponse = {
  /** The ID that is associated with the Savings Plan recommendation. */
  recommendationDetailId?: string;
  recommendationDetailData?: RecommendationDetailData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSavingsPlanPurchaseRecommendationDetailsResponseSchema: Schema<GetSavingsPlanPurchaseRecommendationDetailsResponse> =
  s.object<GetSavingsPlanPurchaseRecommendationDetailsResponse>(
    {
      recommendationDetailId: s.optional(s.string()),
      recommendationDetailData: s.optional(s.lazy(() => recommendationDetailDataSchema)),
      _keysMap: {
        recommendationDetailId: "RecommendationDetailId",
        recommendationDetailData: "RecommendationDetailData",
      },
    },
    { additionalProperties: s.json() },
  );
