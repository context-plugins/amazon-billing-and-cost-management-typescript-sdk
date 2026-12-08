import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingPreferenceForKeySchema, type BillingPreferenceForKey } from "./billing-preference-for-key.js";
import {
  featureUpdateBillingPreferencesRequestSchema,
  type FeatureUpdateBillingPreferencesRequest,
} from "./feature-update-billing-preferences-request.js";

export type UpdateBillingPreferencesRequest = {
  /**
   * The feature to update. Valid values: BILLING_ALERTS, RI_SHARING, CREDIT_SHARING,
   * CREDIT_LEVEL_SHARING, CREDIT_PREFERENCE_OPTIONS. The history features (RI_SHARING_HISTORY and
   * CREDIT_SHARING_HISTORY) are read-only and cannot be updated.
   */
  feature: FeatureUpdateBillingPreferencesRequest;
  /**
   * Key/value pairs to apply. All keys in a single request must be valid for the specified feature
   * and must not be duplicated. For CREDIT_PREFERENCE_OPTIONS, all keys must reference the same
   * creditId.
   */
  billingPreferencesPerKey: BillingPreferenceForKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillingPreferencesRequestSchema: Schema<UpdateBillingPreferencesRequest> =
  s.object<UpdateBillingPreferencesRequest>(
    {
      feature: featureUpdateBillingPreferencesRequestSchema,
      billingPreferencesPerKey: s.array(s.lazy(() => billingPreferenceForKeySchema)),
    },
    { additionalProperties: s.json() },
  );
