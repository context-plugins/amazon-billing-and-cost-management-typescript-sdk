import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option for the commitment (for example, All Upfront or No Upfront). */
export const PaymentOptionRecommendationDetailData = {
  NoUpfront: "NO_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  AllUpfront: "ALL_UPFRONT",
  LightUtilization: "LIGHT_UTILIZATION",
  MediumUtilization: "MEDIUM_UTILIZATION",
  HeavyUtilization: "HEAVY_UTILIZATION",
} as const;
export type PaymentOptionRecommendationDetailData =
  | (typeof PaymentOptionRecommendationDetailData)[keyof typeof PaymentOptionRecommendationDetailData]
  | (string & {});

export const paymentOptionRecommendationDetailDataSchema: EnumSchema<PaymentOptionRecommendationDetailData> =
  s.enumOf<PaymentOptionRecommendationDetailData>(PaymentOptionRecommendationDetailData);
