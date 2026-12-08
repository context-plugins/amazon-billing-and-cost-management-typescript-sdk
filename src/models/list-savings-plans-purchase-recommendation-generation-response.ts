import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { generationSummarySchema, type GenerationSummary } from "./generation-summary.js";

export type ListSavingsPlansPurchaseRecommendationGenerationResponse = {
  /** The list of historical recommendation generations. */
  generationSummaryList?: GenerationSummary[];
  /** The token to retrieve the next set of results. */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSavingsPlansPurchaseRecommendationGenerationResponseSchema: Schema<ListSavingsPlansPurchaseRecommendationGenerationResponse> =
  s.object<ListSavingsPlansPurchaseRecommendationGenerationResponse>(
    {
      generationSummaryList: s.optional(s.array(s.lazy(() => generationSummarySchema))),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        generationSummaryList: "GenerationSummaryList",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
