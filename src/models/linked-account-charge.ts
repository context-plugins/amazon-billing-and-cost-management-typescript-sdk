import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enterpriseSupportTimePeriodSchema,
  type EnterpriseSupportTimePeriod,
} from "./enterprise-support-time-period.js";
import {
  serviceLevelAccountUsageSchema,
  type ServiceLevelAccountUsage,
} from "./service-level-account-usage.js";

export type LinkedAccountCharge = {
  /** The linked account ID. */
  accountId: string;
  /**
   * The payer account ID that is authorized to view Enterprise Support data for all accounts in its
   * Support profile.
   */
  payerAccountId: string;
  /** The type of account. */
  accountType?: string;
  /**
   * The number of billable seconds in the billing period based on when the account was subscribed
   * to Enterprise Support.
   */
  billableSeconds: number;
  /** The total number of seconds in the billing period. */
  totalSeconds: number;
  /** The total support-eligible spend for this account. */
  totalSupportEligibleSpend: string;
  /**
   * The prorated total support-eligible spend based on when the account was subscribed to
   * Enterprise Support.
   */
  proratedTotalSupportEligibleSpend: string;
  /** The time periods during which this account was linked. */
  linkedTimePeriods?: EnterpriseSupportTimePeriod[];
  /** The subscription time periods for this account. */
  subscriptionTimePeriods?: EnterpriseSupportTimePeriod[];
  /** The total support-eligible Reserved Instance spend for this account. */
  totalSupportEligibleReservedInstanceSpend?: string;
  /** The total support-eligible Savings Plan spend for this account. */
  totalSupportEligibleSavingsPlanSpend?: string;
  /** The support-eligible spend broken down by service. */
  supportEligibleSpendByService?: ServiceLevelAccountUsage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkedAccountChargeSchema: Schema<LinkedAccountCharge> = s.object<LinkedAccountCharge>(
  {
    accountId: s.string(),
    payerAccountId: s.string(),
    accountType: s.optional(s.string()),
    billableSeconds: s.int(),
    totalSeconds: s.int(),
    totalSupportEligibleSpend: s.string(),
    proratedTotalSupportEligibleSpend: s.string(),
    linkedTimePeriods: s.optional(s.array(s.lazy(() => enterpriseSupportTimePeriodSchema))),
    subscriptionTimePeriods: s.optional(s.array(s.lazy(() => enterpriseSupportTimePeriodSchema))),
    totalSupportEligibleReservedInstanceSpend: s.optional(s.string()),
    totalSupportEligibleSavingsPlanSpend: s.optional(s.string()),
    supportEligibleSpendByService: s.optional(s.array(s.lazy(() => serviceLevelAccountUsageSchema))),
  },
  { additionalProperties: s.json() },
);
