import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The feature to update. Valid values: BILLING_ALERTS, RI_SHARING, CREDIT_SHARING,
 * CREDIT_LEVEL_SHARING, CREDIT_PREFERENCE_OPTIONS. The history features (RI_SHARING_HISTORY and
 * CREDIT_SHARING_HISTORY) are read-only and cannot be updated.
 */
export const FeatureUpdateBillingPreferencesRequest = {
  RiSharing: "RI_SHARING",
  RiSharingHistory: "RI_SHARING_HISTORY",
  CreditSharing: "CREDIT_SHARING",
  CreditSharingHistory: "CREDIT_SHARING_HISTORY",
  CreditLevelSharing: "CREDIT_LEVEL_SHARING",
  BillingAlerts: "BILLING_ALERTS",
  CreditPreferenceOptions: "CREDIT_PREFERENCE_OPTIONS",
} as const;
export type FeatureUpdateBillingPreferencesRequest =
  | (typeof FeatureUpdateBillingPreferencesRequest)[keyof typeof FeatureUpdateBillingPreferencesRequest]
  | (string & {});

export const featureUpdateBillingPreferencesRequestSchema: EnumSchema<FeatureUpdateBillingPreferencesRequest> =
  s.enumOf<FeatureUpdateBillingPreferencesRequest>(FeatureUpdateBillingPreferencesRequest);
