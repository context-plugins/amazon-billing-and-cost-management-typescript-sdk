import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The number of previous days that you want Amazon Web Services to consider when it calculates your
 * recommendations.
 */
export const LookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApi = {
  SevenDays: "SEVEN_DAYS",
  ThirtyDays: "THIRTY_DAYS",
  SixtyDays: "SIXTY_DAYS",
} as const;
export type LookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApi =
  | (typeof LookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApi)[keyof typeof LookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApi]
  | (string & {});

export const lookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApiSchema: EnumSchema<LookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApi> =
  s.enumOf<LookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApi>(
    LookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApi,
  );
