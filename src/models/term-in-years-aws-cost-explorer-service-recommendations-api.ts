import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reservation term that you want recommendations for. */
export const TermInYearsAwsCostExplorerServiceRecommendationsApi = {
  OneYear: "ONE_YEAR",
  ThreeYears: "THREE_YEARS",
} as const;
export type TermInYearsAwsCostExplorerServiceRecommendationsApi =
  | (typeof TermInYearsAwsCostExplorerServiceRecommendationsApi)[keyof typeof TermInYearsAwsCostExplorerServiceRecommendationsApi]
  | (string & {});

export const termInYearsAwsCostExplorerServiceRecommendationsApiSchema: EnumSchema<TermInYearsAwsCostExplorerServiceRecommendationsApi> =
  s.enumOf<TermInYearsAwsCostExplorerServiceRecommendationsApi>(
    TermInYearsAwsCostExplorerServiceRecommendationsApi,
  );
