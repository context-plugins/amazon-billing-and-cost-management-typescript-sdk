import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The option to see recommendations within the same instance family or recommendations for
 * instances across other families. The default value is SAME_INSTANCE_FAMILY.
 */
export const RecommendationTarget = {
  SameInstanceFamily: "SAME_INSTANCE_FAMILY",
  CrossInstanceFamily: "CROSS_INSTANCE_FAMILY",
} as const;
export type RecommendationTarget =
  | (typeof RecommendationTarget)[keyof typeof RecommendationTarget]
  | (string & {});

export const recommendationTargetSchema: EnumSchema<RecommendationTarget> =
  s.enumOf<RecommendationTarget>(RecommendationTarget);
