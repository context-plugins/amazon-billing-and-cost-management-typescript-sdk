import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pricingPlanSchema, type PricingPlan } from "./pricing-plan.js";

export type GetEnterpriseSupportChargeSummaryResponse = {
  /**
   * The payer account ID that is authorized to view Enterprise Support data for all accounts in its
   * Support profile.
   */
  payerAccountId: string;
  /** The billing month in YYYY-MM format. This must be a month in the past. */
  billingMonth: string;
  /** The start date of the billing period. */
  billingPeriodStartDate: string;
  /** The end date of the billing period. */
  billingPeriodEndDate: string;
  /**
   * Specifies whether the Support charge amount is estimated. When false, the charge amount is
   * finalized.
   */
  isEstimated: boolean;
  /** The date the bill was generated. */
  billDate: string;
  /** The Support charge amount for the account. */
  supportCharge: string;
  /** The total Support charge amount for all accounts in the Support profile. */
  totalSupportCharge: string;
  /** The support discount amount. */
  supportDiscount: string;
  /**
   * The total Support-eligible Spend from all accounts in the Support profile. This includes
   * eligible spend from usage of Amazon Web Services, Reserved Instances, and Savings Plans.
   */
  totalSupportEligibleSpend: string;
  /**
   * The total Support-eligible spend from usage of Amazon Web Services from all accounts in the
   * Support profile.
   */
  totalSupportEligibleUsageSpend: string;
  /**
   * The total Support-eligible Reserved Instance spend from all accounts in the Support profile.
   */
  totalSupportEligibleReservedInstanceSpend: string;
  /** The total Support-eligible Savings Plan spend from all accounts in the Support profile. */
  totalSupportEligibleSavingsPlanSpend: string;
  /**
   * The percentage applied to the total Support-eligible spend to calculate the total Support
   * charge across all accounts in the Support profile.
   */
  supportChargePercentage: string;
  supportEffectivePricingPlan: PricingPlan;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnterpriseSupportChargeSummaryResponseSchema: Schema<GetEnterpriseSupportChargeSummaryResponse> =
  s.object<GetEnterpriseSupportChargeSummaryResponse>(
    {
      payerAccountId: s.string(),
      billingMonth: s.string(),
      billingPeriodStartDate: s.string(),
      billingPeriodEndDate: s.string(),
      isEstimated: s.boolean(),
      billDate: s.string(),
      supportCharge: s.string(),
      totalSupportCharge: s.string(),
      supportDiscount: s.string(),
      totalSupportEligibleSpend: s.string(),
      totalSupportEligibleUsageSpend: s.string(),
      totalSupportEligibleReservedInstanceSpend: s.string(),
      totalSupportEligibleSavingsPlanSpend: s.string(),
      supportChargePercentage: s.string(),
      supportEffectivePricingPlan: pricingPlanSchema,
    },
    { additionalProperties: s.json() },
  );
