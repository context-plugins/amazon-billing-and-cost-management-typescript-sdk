import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservationPurchaseRecommendationMetadataSchema,
  type ReservationPurchaseRecommendationMetadata,
} from "./reservation-purchase-recommendation-metadata.js";
import {
  reservationPurchaseRecommendationSchema,
  type ReservationPurchaseRecommendation,
} from "./reservation-purchase-recommendation.js";

export type GetReservationPurchaseRecommendationResponse = {
  metadata?: ReservationPurchaseRecommendationMetadata;
  /** Recommendations for reservations to purchase. */
  recommendations?: ReservationPurchaseRecommendation[];
  /** The pagination token for the next set of retrievable results. */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReservationPurchaseRecommendationResponseSchema: Schema<GetReservationPurchaseRecommendationResponse> =
  s.object<GetReservationPurchaseRecommendationResponse>(
    {
      metadata: s.optional(s.lazy(() => reservationPurchaseRecommendationMetadataSchema)),
      recommendations: s.optional(s.array(s.lazy(() => reservationPurchaseRecommendationSchema))),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        metadata: "Metadata",
        recommendations: "Recommendations",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
