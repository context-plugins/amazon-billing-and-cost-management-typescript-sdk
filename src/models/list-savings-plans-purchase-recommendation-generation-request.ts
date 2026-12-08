import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  generationStatusListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  type GenerationStatusListSavingsPlansPurchaseRecommendationGenerationRequest,
} from "./generation-status-list-savings-plans-purchase-recommendation-generation-request.js";

export type ListSavingsPlansPurchaseRecommendationGenerationRequest = {
  /** The status of the recommendation generation. */
  generationStatus?: GenerationStatusListSavingsPlansPurchaseRecommendationGenerationRequest;
  /** The IDs for each specific recommendation. */
  recommendationIds?: string[];
  /** The number of recommendations that you want returned in a single response object. */
  pageSize?: number;
  /** The token to retrieve the next set of results. */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSavingsPlansPurchaseRecommendationGenerationRequestSchema: Schema<ListSavingsPlansPurchaseRecommendationGenerationRequest> =
  s.object<ListSavingsPlansPurchaseRecommendationGenerationRequest>(
    {
      generationStatus: s.optional(
        s.lazy(() => generationStatusListSavingsPlansPurchaseRecommendationGenerationRequestSchema),
      ),
      recommendationIds: s.optional(s.array(s.string())),
      pageSize: s.optional(s.int()),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        generationStatus: "GenerationStatus",
        recommendationIds: "RecommendationIds",
        pageSize: "PageSize",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
