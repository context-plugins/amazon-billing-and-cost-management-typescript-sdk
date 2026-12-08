import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The effort required to implement the recommendation. */
export const ImplementationEffortGetRecommendationResponse = {
  VeryLow: "VeryLow",
  Low: "Low",
  Medium: "Medium",
  High: "High",
  VeryHigh: "VeryHigh",
} as const;
export type ImplementationEffortGetRecommendationResponse =
  | (typeof ImplementationEffortGetRecommendationResponse)[keyof typeof ImplementationEffortGetRecommendationResponse]
  | (string & {});

export const implementationEffortGetRecommendationResponseSchema: EnumSchema<ImplementationEffortGetRecommendationResponse> =
  s.enumOf<ImplementationEffortGetRecommendationResponse>(ImplementationEffortGetRecommendationResponse);
