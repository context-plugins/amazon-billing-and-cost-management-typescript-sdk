import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The feature this preference belongs to. */
export const Feature = {
  RiSharing: "RI_SHARING",
  RiSharingHistory: "RI_SHARING_HISTORY",
  CreditSharing: "CREDIT_SHARING",
  CreditSharingHistory: "CREDIT_SHARING_HISTORY",
  CreditLevelSharing: "CREDIT_LEVEL_SHARING",
  BillingAlerts: "BILLING_ALERTS",
  CreditPreferenceOptions: "CREDIT_PREFERENCE_OPTIONS",
} as const;
export type Feature = (typeof Feature)[keyof typeof Feature] | (string & {});

export const featureSchema: EnumSchema<Feature> = s.enumOf<Feature>(Feature);
