import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationTargetSchema, type RecommendationTarget } from "./recommendation-target.js";

export type RightsizingRecommendationConfiguration = {
  /**
   * The option to see recommendations within the same instance family or recommendations for
   * instances across other families. The default value is SAME_INSTANCE_FAMILY.
   */
  recommendationTarget: RecommendationTarget;
  /**
   * The option to consider RI or Savings Plans discount benefits in your savings calculation. The
   * default value is TRUE.
   */
  benefitsConsidered: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rightsizingRecommendationConfigurationSchema: Schema<RightsizingRecommendationConfiguration> =
  s.object<RightsizingRecommendationConfiguration>(
    {
      recommendationTarget: recommendationTargetSchema,
      benefitsConsidered: s.boolean(),
      _keysMap: {
        recommendationTarget: "RecommendationTarget",
        benefitsConsidered: "BenefitsConsidered",
      },
    },
    { additionalProperties: s.json() },
  );
