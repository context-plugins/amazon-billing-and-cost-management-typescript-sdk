import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option that's used to generate these recommendations. */
export const PaymentOptionGetSavingsPlansPurchaseRecommendationRequest = {
  NoUpfront: "NO_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  AllUpfront: "ALL_UPFRONT",
  LightUtilization: "LIGHT_UTILIZATION",
  MediumUtilization: "MEDIUM_UTILIZATION",
  HeavyUtilization: "HEAVY_UTILIZATION",
} as const;
export type PaymentOptionGetSavingsPlansPurchaseRecommendationRequest =
  | (typeof PaymentOptionGetSavingsPlansPurchaseRecommendationRequest)[keyof typeof PaymentOptionGetSavingsPlansPurchaseRecommendationRequest]
  | (string & {});

export const paymentOptionGetSavingsPlansPurchaseRecommendationRequestSchema: EnumSchema<PaymentOptionGetSavingsPlansPurchaseRecommendationRequest> =
  s.enumOf<PaymentOptionGetSavingsPlansPurchaseRecommendationRequest>(
    PaymentOptionGetSavingsPlansPurchaseRecommendationRequest,
  );
