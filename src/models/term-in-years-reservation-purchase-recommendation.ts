import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The term of the reservation that you want recommendations for, in years. */
export const TermInYearsReservationPurchaseRecommendation = {
  OneYear: "ONE_YEAR",
  ThreeYears: "THREE_YEARS",
} as const;
export type TermInYearsReservationPurchaseRecommendation =
  | (typeof TermInYearsReservationPurchaseRecommendation)[keyof typeof TermInYearsReservationPurchaseRecommendation]
  | (string & {});

export const termInYearsReservationPurchaseRecommendationSchema: EnumSchema<TermInYearsReservationPurchaseRecommendation> =
  s.enumOf<TermInYearsReservationPurchaseRecommendation>(TermInYearsReservationPurchaseRecommendation);
