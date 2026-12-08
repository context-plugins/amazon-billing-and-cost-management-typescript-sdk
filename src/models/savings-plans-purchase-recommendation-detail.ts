import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savingsPlansDetailsSchema, type SavingsPlansDetails } from "./savings-plans-details.js";

export type SavingsPlansPurchaseRecommendationDetail = {
  savingsPlansDetails?: SavingsPlansDetails;
  /** The AccountID the recommendation is generated for. */
  accountId?: string;
  /** The upfront cost of the recommended Savings Plans, based on the selected payment option. */
  upfrontCost?: string;
  /**
   * The estimated return on investment that's based on the recommended Savings Plans that you
   * purchased. This is calculated as estimatedSavingsAmount/ estimatedSPCost*100.
   */
  estimatedRoi?: string;
  /**
   * The currency code that Amazon Web Services used to generate the recommendations and present
   * potential savings.
   */
  currencyCode?: string;
  /** The cost of the recommended Savings Plans over the length of the lookback period. */
  estimatedSpCost?: string;
  /**
   * The remaining On-Demand cost estimated to not be covered by the recommended Savings Plans, over
   * the length of the lookback period.
   */
  estimatedOnDemandCost?: string;
  /**
   * The estimated On-Demand costs you expect with no additional commitment, based on your usage of
   * the selected time period and the Savings Plans you own.
   */
  estimatedOnDemandCostWithCurrentCommitment?: string;
  /**
   * The estimated savings amount that's based on the recommended Savings Plans over the length of
   * the lookback period.
   */
  estimatedSavingsAmount?: string;
  /**
   * The estimated savings percentage relative to the total cost of applicable On-Demand usage over
   * the lookback period.
   */
  estimatedSavingsPercentage?: string;
  /**
   * The recommended hourly commitment level for the Savings Plans type and the configuration that's
   * based on the usage during the lookback period.
   */
  hourlyCommitmentToPurchase?: string;
  /** The estimated utilization of the recommended Savings Plans. */
  estimatedAverageUtilization?: string;
  /** The estimated monthly savings amount based on the recommended Savings Plans. */
  estimatedMonthlySavingsAmount?: string;
  /**
   * The lowest value of hourly On-Demand spend over the lookback period of the applicable usage
   * type.
   */
  currentMinimumHourlyOnDemandSpend?: string;
  /**
   * The highest value of hourly On-Demand spend over the lookback period of the applicable usage
   * type.
   */
  currentMaximumHourlyOnDemandSpend?: string;
  /**
   * The average value of hourly On-Demand spend over the lookback period of the applicable usage
   * type.
   */
  currentAverageHourlyOnDemandSpend?: string;
  /** Contains detailed information about a specific Savings Plan recommendation. */
  recommendationDetailId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansPurchaseRecommendationDetailSchema: Schema<SavingsPlansPurchaseRecommendationDetail> =
  s.object<SavingsPlansPurchaseRecommendationDetail>(
    {
      savingsPlansDetails: s.optional(s.lazy(() => savingsPlansDetailsSchema)),
      accountId: s.optional(s.string()),
      upfrontCost: s.optional(s.string()),
      estimatedRoi: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      estimatedSpCost: s.optional(s.string()),
      estimatedOnDemandCost: s.optional(s.string()),
      estimatedOnDemandCostWithCurrentCommitment: s.optional(s.string()),
      estimatedSavingsAmount: s.optional(s.string()),
      estimatedSavingsPercentage: s.optional(s.string()),
      hourlyCommitmentToPurchase: s.optional(s.string()),
      estimatedAverageUtilization: s.optional(s.string()),
      estimatedMonthlySavingsAmount: s.optional(s.string()),
      currentMinimumHourlyOnDemandSpend: s.optional(s.string()),
      currentMaximumHourlyOnDemandSpend: s.optional(s.string()),
      currentAverageHourlyOnDemandSpend: s.optional(s.string()),
      recommendationDetailId: s.optional(s.string()),
      _keysMap: {
        savingsPlansDetails: "SavingsPlansDetails",
        accountId: "AccountId",
        upfrontCost: "UpfrontCost",
        estimatedRoi: "EstimatedROI",
        currencyCode: "CurrencyCode",
        estimatedSpCost: "EstimatedSPCost",
        estimatedOnDemandCost: "EstimatedOnDemandCost",
        estimatedOnDemandCostWithCurrentCommitment: "EstimatedOnDemandCostWithCurrentCommitment",
        estimatedSavingsAmount: "EstimatedSavingsAmount",
        estimatedSavingsPercentage: "EstimatedSavingsPercentage",
        hourlyCommitmentToPurchase: "HourlyCommitmentToPurchase",
        estimatedAverageUtilization: "EstimatedAverageUtilization",
        estimatedMonthlySavingsAmount: "EstimatedMonthlySavingsAmount",
        currentMinimumHourlyOnDemandSpend: "CurrentMinimumHourlyOnDemandSpend",
        currentMaximumHourlyOnDemandSpend: "CurrentMaximumHourlyOnDemandSpend",
        currentAverageHourlyOnDemandSpend: "CurrentAverageHourlyOnDemandSpend",
        recommendationDetailId: "RecommendationDetailId",
      },
    },
    { additionalProperties: s.json() },
  );
