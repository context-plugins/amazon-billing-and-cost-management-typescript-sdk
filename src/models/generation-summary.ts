import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { generationStatusSchema, type GenerationStatus } from "./generation-status.js";

export type GenerationSummary = {
  /** Indicates the ID for this specific recommendation. */
  recommendationId?: string;
  /** Indicates whether the recommendation generation succeeded, is processing, or failed. */
  generationStatus?: GenerationStatus;
  /** Indicates the start time of the recommendation generation. */
  generationStartedTime?: string;
  /** Indicates the completion time of the recommendation generation. */
  generationCompletionTime?: string;
  /** Indicates the estimated time for when the recommendation generation will complete. */
  estimatedCompletionTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generationSummarySchema: Schema<GenerationSummary> = s.object<GenerationSummary>(
  {
    recommendationId: s.optional(s.string()),
    generationStatus: s.optional(s.lazy(() => generationStatusSchema)),
    generationStartedTime: s.optional(s.string()),
    generationCompletionTime: s.optional(s.string()),
    estimatedCompletionTime: s.optional(s.string()),
    _keysMap: {
      recommendationId: "RecommendationId",
      generationStatus: "GenerationStatus",
      generationStartedTime: "GenerationStartedTime",
      generationCompletionTime: "GenerationCompletionTime",
      estimatedCompletionTime: "EstimatedCompletionTime",
    },
  },
  { additionalProperties: s.json() },
);
