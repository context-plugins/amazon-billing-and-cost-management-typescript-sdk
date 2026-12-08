import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountScopeSavingsPlansPurchaseRecommendationSchema,
  type AccountScopeSavingsPlansPurchaseRecommendation,
} from "./account-scope-savings-plans-purchase-recommendation.js";
import {
  lookbackPeriodInDaysSavingsPlansPurchaseRecommendationSchema,
  type LookbackPeriodInDaysSavingsPlansPurchaseRecommendation,
} from "./lookback-period-in-days-savings-plans-purchase-recommendation.js";
import {
  paymentOptionSavingsPlansPurchaseRecommendationSchema,
  type PaymentOptionSavingsPlansPurchaseRecommendation,
} from "./payment-option-savings-plans-purchase-recommendation.js";
import {
  savingsPlansPurchaseRecommendationDetailSchema,
  type SavingsPlansPurchaseRecommendationDetail,
} from "./savings-plans-purchase-recommendation-detail.js";
import {
  savingsPlansPurchaseRecommendationSummarySchema,
  type SavingsPlansPurchaseRecommendationSummary,
} from "./savings-plans-purchase-recommendation-summary.js";
import {
  savingsPlansTypeSavingsPlansPurchaseRecommendationSchema,
  type SavingsPlansTypeSavingsPlansPurchaseRecommendation,
} from "./savings-plans-type-savings-plans-purchase-recommendation.js";
import {
  termInYearsSavingsPlansPurchaseRecommendationSchema,
  type TermInYearsSavingsPlansPurchaseRecommendation,
} from "./term-in-years-savings-plans-purchase-recommendation.js";

export type SavingsPlansPurchaseRecommendation = {
  /**
   * The account scope that you want your recommendations for. Amazon Web Services calculates
   * recommendations that include the management account and member accounts if the value is set to
   * PAYER. If the value is LINKED, recommendations are calculated for individual member accounts
   * only.
   */
  accountScope?: AccountScopeSavingsPlansPurchaseRecommendation;
  /** The requested Savings Plans recommendation type. */
  savingsPlansType?: SavingsPlansTypeSavingsPlansPurchaseRecommendation;
  /** The Savings Plans recommendation term in years. It's used to generate the recommendation. */
  termInYears?: TermInYearsSavingsPlansPurchaseRecommendation;
  /** The payment option that's used to generate the recommendation. */
  paymentOption?: PaymentOptionSavingsPlansPurchaseRecommendation;
  /** The lookback period in days that's used to generate the recommendation. */
  lookbackPeriodInDays?: LookbackPeriodInDaysSavingsPlansPurchaseRecommendation;
  /**
   * Details for the Savings Plans that we recommend that you purchase to cover existing Savings
   * Plans eligible workloads.
   */
  savingsPlansPurchaseRecommendationDetails?: SavingsPlansPurchaseRecommendationDetail[];
  savingsPlansPurchaseRecommendationSummary?: SavingsPlansPurchaseRecommendationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansPurchaseRecommendationSchema: Schema<SavingsPlansPurchaseRecommendation> =
  s.object<SavingsPlansPurchaseRecommendation>(
    {
      accountScope: s.optional(s.lazy(() => accountScopeSavingsPlansPurchaseRecommendationSchema)),
      savingsPlansType: s.optional(s.lazy(() => savingsPlansTypeSavingsPlansPurchaseRecommendationSchema)),
      termInYears: s.optional(s.lazy(() => termInYearsSavingsPlansPurchaseRecommendationSchema)),
      paymentOption: s.optional(s.lazy(() => paymentOptionSavingsPlansPurchaseRecommendationSchema)),
      lookbackPeriodInDays: s.optional(
        s.lazy(() => lookbackPeriodInDaysSavingsPlansPurchaseRecommendationSchema),
      ),
      savingsPlansPurchaseRecommendationDetails: s.optional(
        s.array(s.lazy(() => savingsPlansPurchaseRecommendationDetailSchema)),
      ),
      savingsPlansPurchaseRecommendationSummary: s.optional(
        s.lazy(() => savingsPlansPurchaseRecommendationSummarySchema),
      ),
      _keysMap: {
        accountScope: "AccountScope",
        savingsPlansType: "SavingsPlansType",
        termInYears: "TermInYears",
        paymentOption: "PaymentOption",
        lookbackPeriodInDays: "LookbackPeriodInDays",
        savingsPlansPurchaseRecommendationDetails: "SavingsPlansPurchaseRecommendationDetails",
        savingsPlansPurchaseRecommendationSummary: "SavingsPlansPurchaseRecommendationSummary",
      },
    },
    { additionalProperties: s.json() },
  );
