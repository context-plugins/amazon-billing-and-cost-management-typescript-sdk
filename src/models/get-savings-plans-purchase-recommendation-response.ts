import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  savingsPlansPurchaseRecommendationMetadataSchema,
  type SavingsPlansPurchaseRecommendationMetadata,
} from "./savings-plans-purchase-recommendation-metadata.js";
import {
  savingsPlansPurchaseRecommendationSchema,
  type SavingsPlansPurchaseRecommendation,
} from "./savings-plans-purchase-recommendation.js";

export type GetSavingsPlansPurchaseRecommendationResponse = {
  metadata?: SavingsPlansPurchaseRecommendationMetadata;
  savingsPlansPurchaseRecommendation?: SavingsPlansPurchaseRecommendation;
  /**
   * The token for the next set of retrievable results. Amazon Web Services provides the token when
   * the response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSavingsPlansPurchaseRecommendationResponseSchema: Schema<GetSavingsPlansPurchaseRecommendationResponse> =
  s.object<GetSavingsPlansPurchaseRecommendationResponse>(
    {
      metadata: s.optional(s.lazy(() => savingsPlansPurchaseRecommendationMetadataSchema)),
      savingsPlansPurchaseRecommendation: s.optional(s.lazy(() => savingsPlansPurchaseRecommendationSchema)),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        metadata: "Metadata",
        savingsPlansPurchaseRecommendation: "SavingsPlansPurchaseRecommendation",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
