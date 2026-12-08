import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The account scope that you want your recommendations for. Amazon Web Services calculates
 * recommendations that include the management account and member accounts if the value is set to
 * PAYER. If the value is LINKED, recommendations are calculated for individual member accounts
 * only.
 */
export const AccountScopeSavingsPlansPurchaseRecommendation = {
  Payer: "PAYER",
  Linked: "LINKED",
} as const;
export type AccountScopeSavingsPlansPurchaseRecommendation =
  | (typeof AccountScopeSavingsPlansPurchaseRecommendation)[keyof typeof AccountScopeSavingsPlansPurchaseRecommendation]
  | (string & {});

export const accountScopeSavingsPlansPurchaseRecommendationSchema: EnumSchema<AccountScopeSavingsPlansPurchaseRecommendation> =
  s.enumOf<AccountScopeSavingsPlansPurchaseRecommendation>(AccountScopeSavingsPlansPurchaseRecommendation);
