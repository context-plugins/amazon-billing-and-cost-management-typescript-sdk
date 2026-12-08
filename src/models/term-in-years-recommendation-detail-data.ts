import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The term of the commitment in years. */
export const TermInYearsRecommendationDetailData = {
  OneYear: "ONE_YEAR",
  ThreeYears: "THREE_YEARS",
} as const;
export type TermInYearsRecommendationDetailData =
  | (typeof TermInYearsRecommendationDetailData)[keyof typeof TermInYearsRecommendationDetailData]
  | (string & {});

export const termInYearsRecommendationDetailDataSchema: EnumSchema<TermInYearsRecommendationDetailData> =
  s.enumOf<TermInYearsRecommendationDetailData>(TermInYearsRecommendationDetailData);
