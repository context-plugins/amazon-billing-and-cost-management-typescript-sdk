import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The account scope that Amazon Web Services recommends that you purchase this instance for. For
 * example, you can purchase this reservation for an entire organization in Amazon Web Services
 * Organizations.
 */
export const AccountScopeReservationPurchaseRecommendation = {
  Payer: "PAYER",
  Linked: "LINKED",
} as const;
export type AccountScopeReservationPurchaseRecommendation =
  | (typeof AccountScopeReservationPurchaseRecommendation)[keyof typeof AccountScopeReservationPurchaseRecommendation]
  | (string & {});

export const accountScopeReservationPurchaseRecommendationSchema: EnumSchema<AccountScopeReservationPurchaseRecommendation> =
  s.enumOf<AccountScopeReservationPurchaseRecommendation>(AccountScopeReservationPurchaseRecommendation);
