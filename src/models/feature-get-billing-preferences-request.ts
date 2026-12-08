import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FeatureGetBillingPreferencesRequest = {
  RiSharing: "RI_SHARING",
  RiSharingHistory: "RI_SHARING_HISTORY",
  CreditSharing: "CREDIT_SHARING",
  CreditSharingHistory: "CREDIT_SHARING_HISTORY",
  CreditLevelSharing: "CREDIT_LEVEL_SHARING",
  BillingAlerts: "BILLING_ALERTS",
  CreditPreferenceOptions: "CREDIT_PREFERENCE_OPTIONS",
} as const;
export type FeatureGetBillingPreferencesRequest =
  | (typeof FeatureGetBillingPreferencesRequest)[keyof typeof FeatureGetBillingPreferencesRequest]
  | (string & {});

export const featureGetBillingPreferencesRequestSchema: EnumSchema<FeatureGetBillingPreferencesRequest> =
  s.enumOf<FeatureGetBillingPreferencesRequest>(FeatureGetBillingPreferencesRequest);
