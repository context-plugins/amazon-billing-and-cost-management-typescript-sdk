import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The feature associated with the recommended action. */
export const FeatureRecommendedAction = {
  Account: "ACCOUNT",
  Budgets: "BUDGETS",
  CostAnomalyDetection: "COST_ANOMALY_DETECTION",
  CostOptimizationHub: "COST_OPTIMIZATION_HUB",
  FreeTier: "FREE_TIER",
  Iam: "IAM",
  Payments: "PAYMENTS",
  Reservations: "RESERVATIONS",
  SavingsPlans: "SAVINGS_PLANS",
  TaxSettings: "TAX_SETTINGS",
} as const;
export type FeatureRecommendedAction =
  | (typeof FeatureRecommendedAction)[keyof typeof FeatureRecommendedAction]
  | (string & {});

export const featureRecommendedActionSchema: EnumSchema<FeatureRecommendedAction> =
  s.enumOf<FeatureRecommendedAction>(FeatureRecommendedAction);
