import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rightsizingRecommendationConfigurationSchema,
  type RightsizingRecommendationConfiguration,
} from "./rightsizing-recommendation-configuration.js";
import {
  rightsizingRecommendationMetadataSchema,
  type RightsizingRecommendationMetadata,
} from "./rightsizing-recommendation-metadata.js";
import {
  rightsizingRecommendationSummarySchema,
  type RightsizingRecommendationSummary,
} from "./rightsizing-recommendation-summary.js";
import {
  rightsizingRecommendationSchema,
  type RightsizingRecommendation,
} from "./rightsizing-recommendation.js";

export type GetRightsizingRecommendationResponse = {
  metadata?: RightsizingRecommendationMetadata;
  summary?: RightsizingRecommendationSummary;
  /** Recommendations to rightsize resources. */
  rightsizingRecommendations?: RightsizingRecommendation[];
  /** The token to retrieve the next set of results. */
  nextPageToken?: string;
  configuration?: RightsizingRecommendationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRightsizingRecommendationResponseSchema: Schema<GetRightsizingRecommendationResponse> =
  s.object<GetRightsizingRecommendationResponse>(
    {
      metadata: s.optional(s.lazy(() => rightsizingRecommendationMetadataSchema)),
      summary: s.optional(s.lazy(() => rightsizingRecommendationSummarySchema)),
      rightsizingRecommendations: s.optional(s.array(s.lazy(() => rightsizingRecommendationSchema))),
      nextPageToken: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => rightsizingRecommendationConfigurationSchema)),
      _keysMap: {
        metadata: "Metadata",
        summary: "Summary",
        rightsizingRecommendations: "RightsizingRecommendations",
        nextPageToken: "NextPageToken",
        configuration: "Configuration",
      },
    },
    { additionalProperties: s.json() },
  );
