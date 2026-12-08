import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of action you can take by adopting the recommended action. */
export const TypeRecommendedAction = {
  AddAlternateBillingContact: "ADD_ALTERNATE_BILLING_CONTACT",
  CreateAnomalyMonitor: "CREATE_ANOMALY_MONITOR",
  CreateBudget: "CREATE_BUDGET",
  EnableCostOptimizationHub: "ENABLE_COST_OPTIMIZATION_HUB",
  MigrateToGranularPermissions: "MIGRATE_TO_GRANULAR_PERMISSIONS",
  PaymentsDue: "PAYMENTS_DUE",
  PaymentsPastDue: "PAYMENTS_PAST_DUE",
  ReviewAnomalies: "REVIEW_ANOMALIES",
  ReviewBudgetAlerts: "REVIEW_BUDGET_ALERTS",
  ReviewBudgetsExceeded: "REVIEW_BUDGETS_EXCEEDED",
  ReviewExpiringRi: "REVIEW_EXPIRING_RI",
  ReviewExpiringSp: "REVIEW_EXPIRING_SP",
  ReviewFreetierUsageAlerts: "REVIEW_FREETIER_USAGE_ALERTS",
  ReviewFreetierCreditsRemaining: "REVIEW_FREETIER_CREDITS_REMAINING",
  ReviewFreetierDaysRemaining: "REVIEW_FREETIER_DAYS_REMAINING",
  ReviewSavingsOpportunityRecommendations: "REVIEW_SAVINGS_OPPORTUNITY_RECOMMENDATIONS",
  UpdateExpiredPaymentMethod: "UPDATE_EXPIRED_PAYMENT_METHOD",
  UpdateInvalidPaymentMethod: "UPDATE_INVALID_PAYMENT_METHOD",
  UpdateTaxExemptionCertificate: "UPDATE_TAX_EXEMPTION_CERTIFICATE",
  UpdateTaxRegistrationNumber: "UPDATE_TAX_REGISTRATION_NUMBER",
} as const;
export type TypeRecommendedAction =
  | (typeof TypeRecommendedAction)[keyof typeof TypeRecommendedAction]
  | (string & {});

export const typeRecommendedActionSchema: EnumSchema<TypeRecommendedAction> =
  s.enumOf<TypeRecommendedAction>(TypeRecommendedAction);
