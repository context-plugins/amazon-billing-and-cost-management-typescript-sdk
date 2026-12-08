import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalChargeSchema, type AdditionalCharge } from "./additional-charge.js";
import { chargeAccountSchema, type ChargeAccount } from "./charge-account.js";
import { contractAccountSchema, type ContractAccount } from "./contract-account.js";
import { pricingPlanSchema, type PricingPlan } from "./pricing-plan.js";

export type GetEnterpriseSupportContractDetailsResponse = {
  /**
   * When true, the Enterprise Support contract is active. When false, the Enterprise Support
   * Contract is inactive.
   */
  isContractActive?: boolean;
  /**
   * The method used to distribute the total Support charge amount across each account in the
   * Support profile. Valid values: Proportional, Fixed_Percentage. Proportional means support
   * charges are distributed to each account in proportion to its eligible Spend. Fixed_Percentage
   * means support charges are distributed across accounts according to pre-configured percentages
   * from the contract.
   */
  supportAllocationMethod: string;
  /**
   * When supportReservedInstanceTreatmentMethod = AmortizedCustom, only amortized fees for Reserved
   * Instances purchased on or after this date are included in the calculation. This field is Null
   * for all other treatment methods.
   */
  supportReservedInstanceAmortizationStartDate?: string;
  /**
   * The method used to include Reserved Instance (RI) fees in the Enterprise Support charge
   * calculation. Valid values: None (RI fees excluded from Support-eligible spend), Upfront (full
   * upfront RI fees included in month of purchase), Amortized (RI fees spread over commitment term
   * for RIs purchased on or after Support subscription start date), AmortizedCustom (same as
   * Amortized but only for RIs purchased on or after a specified custom start date), AmortizedAll
   * (RI fees amortized for all active RIs including those purchased before Support subscription
   * started).
   */
  supportReservedInstanceTreatmentMethod?: string;
  /**
   * This is applicable when supportSavingsPlansTreatmentMethod = Amortized and is Null for all
   * other methods. It shows the start date from which Savings Plan fees are included in Support
   * Eligible Spend.
   */
  supportSavingsPlansAmortizationStartDate?: string;
  /**
   * The method used to include Savings Plans fees in Enterprise Support charge calculations. Valid
   * values: None (Savings Plan fees excluded from Support-eligible spend), Upfront (full upfront
   * Savings Plan fees included in month of purchase), Amortized (Savings Plan fees spread over
   * commitment term for Savings Plans purchased on or after Support subscription start date),
   * AmortizedCustom (same as Amortized but only for Savings Plans purchased on or after a specified
   * custom start date), AmortizedAll (Savings Plan fees amortized for all active Savings Plans
   * including those purchased before Support sub
   */
  supportSavingsPlansTreatmentMethod?: string;
  /**
   * The start date for accounts subscribed or unsubscribed to Support billing during the billing
   * month.
   */
  supportProrateStartDate?: string;
  /** The list of accounts covered by the Enterprise Support contract. */
  contractPayerAccountIds: ContractAccount[];
  /** The list of payer accounts and their charge allocation percentages. */
  chargedPayerAccountIds: ChargeAccount[];
  /** Any Additional support charges applied to the contract. */
  additionalSupportCharge?: AdditionalCharge[];
  /** Any Additional support-eligible usage spend charges. */
  additionalSupportEligibleUsageSpend?: AdditionalCharge[];
  /** The pricing plans associated with this Enterprise Support contract. */
  pricingPlans: PricingPlan[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnterpriseSupportContractDetailsResponseSchema: Schema<GetEnterpriseSupportContractDetailsResponse> =
  s.object<GetEnterpriseSupportContractDetailsResponse>(
    {
      isContractActive: s.optional(s.boolean()),
      supportAllocationMethod: s.string(),
      supportReservedInstanceAmortizationStartDate: s.optional(s.string()),
      supportReservedInstanceTreatmentMethod: s.optional(s.string()),
      supportSavingsPlansAmortizationStartDate: s.optional(s.string()),
      supportSavingsPlansTreatmentMethod: s.optional(s.string()),
      supportProrateStartDate: s.optional(s.string()),
      contractPayerAccountIds: s.array(s.lazy(() => contractAccountSchema)),
      chargedPayerAccountIds: s.array(s.lazy(() => chargeAccountSchema)),
      additionalSupportCharge: s.optional(s.array(s.lazy(() => additionalChargeSchema))),
      additionalSupportEligibleUsageSpend: s.optional(s.array(s.lazy(() => additionalChargeSchema))),
      pricingPlans: s.array(s.lazy(() => pricingPlanSchema)),
    },
    { additionalProperties: s.json() },
  );
