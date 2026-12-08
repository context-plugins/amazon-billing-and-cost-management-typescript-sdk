import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingPeriodSchema, type BillingPeriod } from "./billing-period.js";
import { featureSchema, type Feature } from "./feature.js";
import { valueSchema, type Value } from "./value.js";

export type BillingPreferenceSummary = {
  /** The feature this preference belongs to. */
  feature: Feature;
  /** The preference key. Format depends on the feature. */
  key: string;
  /** The preference value. Valid values: ENABLED or DISABLED. */
  value: Value;
  /** The display name of the account. Populated together with accountId; null otherwise. */
  accountName?: string;
  /**
   * The associated Amazon Web Services account ID. Populated for account-list keys; null otherwise.
   */
  accountId?: string;
  billingPeriod?: BillingPeriod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingPreferenceSummarySchema: Schema<BillingPreferenceSummary> =
  s.object<BillingPreferenceSummary>(
    {
      feature: featureSchema,
      key: s.string(),
      value: valueSchema,
      accountName: s.optional(s.string()),
      accountId: s.optional(s.string()),
      billingPeriod: s.optional(s.lazy(() => billingPeriodSchema)),
    },
    { additionalProperties: s.json() },
  );
