import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option for the reservation (for example, AllUpfront or NoUpfront). */
export const PaymentOptionReservationPurchaseRecommendation = {
  NoUpfront: "NO_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  AllUpfront: "ALL_UPFRONT",
  LightUtilization: "LIGHT_UTILIZATION",
  MediumUtilization: "MEDIUM_UTILIZATION",
  HeavyUtilization: "HEAVY_UTILIZATION",
} as const;
export type PaymentOptionReservationPurchaseRecommendation =
  | (typeof PaymentOptionReservationPurchaseRecommendation)[keyof typeof PaymentOptionReservationPurchaseRecommendation]
  | (string & {});

export const paymentOptionReservationPurchaseRecommendationSchema: EnumSchema<PaymentOptionReservationPurchaseRecommendation> =
  s.enumOf<PaymentOptionReservationPurchaseRecommendation>(PaymentOptionReservationPurchaseRecommendation);
