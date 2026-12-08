import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of action you can take by adopting the recommendation. */
export const ActionTypeGetRecommendationResponse = {
  Rightsize: "Rightsize",
  Stop: "Stop",
  Upgrade: "Upgrade",
  PurchaseSavingsPlans: "PurchaseSavingsPlans",
  PurchaseReservedInstances: "PurchaseReservedInstances",
  MigrateToGraviton: "MigrateToGraviton",
  Delete: "Delete",
  ScaleIn: "ScaleIn",
} as const;
export type ActionTypeGetRecommendationResponse =
  | (typeof ActionTypeGetRecommendationResponse)[keyof typeof ActionTypeGetRecommendationResponse]
  | (string & {});

export const actionTypeGetRecommendationResponseSchema: EnumSchema<ActionTypeGetRecommendationResponse> =
  s.enumOf<ActionTypeGetRecommendationResponse>(ActionTypeGetRecommendationResponse);
