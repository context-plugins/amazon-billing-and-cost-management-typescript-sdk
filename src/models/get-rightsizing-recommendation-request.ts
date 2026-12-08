import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  rightsizingRecommendationConfigurationSchema,
  type RightsizingRecommendationConfiguration,
} from "./rightsizing-recommendation-configuration.js";

export type GetRightsizingRecommendationRequest = {
  filter?: Expression;
  configuration?: RightsizingRecommendationConfiguration;
  /**
   * The specific service that you want recommendations for. The only valid value for
   * GetRightsizingRecommendation is "AmazonEC2".
   */
  service: string;
  /** The number of recommendations that you want returned in a single response object. */
  pageSize?: number;
  /** The pagination token that indicates the next set of results that you want to retrieve. */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRightsizingRecommendationRequestSchema: Schema<GetRightsizingRecommendationRequest> =
  s.object<GetRightsizingRecommendationRequest>(
    {
      filter: s.optional(s.lazy(() => expressionSchema)),
      configuration: s.optional(s.lazy(() => rightsizingRecommendationConfigurationSchema)),
      service: s.string(),
      pageSize: s.optional(s.int()),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        filter: "Filter",
        configuration: "Configuration",
        service: "Service",
        pageSize: "PageSize",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
