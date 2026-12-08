import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option that's used to generate the recommendation. */
export const PaymentOptionSavingsPlansPurchaseRecommendation = {
  NoUpfront: "NO_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  AllUpfront: "ALL_UPFRONT",
  LightUtilization: "LIGHT_UTILIZATION",
  MediumUtilization: "MEDIUM_UTILIZATION",
  HeavyUtilization: "HEAVY_UTILIZATION",
} as const;
export type PaymentOptionSavingsPlansPurchaseRecommendation =
  | (typeof PaymentOptionSavingsPlansPurchaseRecommendation)[keyof typeof PaymentOptionSavingsPlansPurchaseRecommendation]
  | (string & {});

export const paymentOptionSavingsPlansPurchaseRecommendationSchema: EnumSchema<PaymentOptionSavingsPlansPurchaseRecommendation> =
  s.enumOf<PaymentOptionSavingsPlansPurchaseRecommendation>(PaymentOptionSavingsPlansPurchaseRecommendation);
