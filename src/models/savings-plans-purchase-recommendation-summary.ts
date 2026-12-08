import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsPlansPurchaseRecommendationSummary = {
  /**
   * The estimated return on investment that's based on the recommended Savings Plans and estimated
   * savings.
   */
  estimatedRoi?: string;
  /**
   * The currency code that Amazon Web Services used to generate the recommendations and present
   * potential savings.
   */
  currencyCode?: string;
  /**
   * The estimated total cost of the usage after purchasing the recommended Savings Plans. This is a
   * sum of the cost of Savings Plans during this term, and the remaining On-Demand usage.
   */
  estimatedTotalCost?: string;
  /** The current total on demand spend of the applicable usage types over the lookback period. */
  currentOnDemandSpend?: string;
  /**
   * The estimated total savings over the lookback period, based on the purchase of the recommended
   * Savings Plans.
   */
  estimatedSavingsAmount?: string;
  /** The aggregate number of Savings Plans recommendations that exist for your account. */
  totalRecommendationCount?: string;
  /** The recommended Savings Plans cost on a daily (24 hourly) basis. */
  dailyCommitmentToPurchase?: string;
  /** The recommended hourly commitment that's based on the recommendation parameters. */
  hourlyCommitmentToPurchase?: string;
  /**
   * The estimated savings relative to the total cost of On-Demand usage, over the lookback period.
   * This is calculated as estimatedSavingsAmount/ CurrentOnDemandSpend*100.
   */
  estimatedSavingsPercentage?: string;
  /**
   * The estimated monthly savings amount that's based on the recommended Savings Plans purchase.
   */
  estimatedMonthlySavingsAmount?: string;
  /**
   * The estimated On-Demand costs you expect with no additional commitment. It's based on your
   * usage of the selected time period and the Savings Plans you own.
   */
  estimatedOnDemandCostWithCurrentCommitment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansPurchaseRecommendationSummarySchema: Schema<SavingsPlansPurchaseRecommendationSummary> =
  s.object<SavingsPlansPurchaseRecommendationSummary>(
    {
      estimatedRoi: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      estimatedTotalCost: s.optional(s.string()),
      currentOnDemandSpend: s.optional(s.string()),
      estimatedSavingsAmount: s.optional(s.string()),
      totalRecommendationCount: s.optional(s.string()),
      dailyCommitmentToPurchase: s.optional(s.string()),
      hourlyCommitmentToPurchase: s.optional(s.string()),
      estimatedSavingsPercentage: s.optional(s.string()),
      estimatedMonthlySavingsAmount: s.optional(s.string()),
      estimatedOnDemandCostWithCurrentCommitment: s.optional(s.string()),
      _keysMap: {
        estimatedRoi: "EstimatedROI",
        currencyCode: "CurrencyCode",
        estimatedTotalCost: "EstimatedTotalCost",
        currentOnDemandSpend: "CurrentOnDemandSpend",
        estimatedSavingsAmount: "EstimatedSavingsAmount",
        totalRecommendationCount: "TotalRecommendationCount",
        dailyCommitmentToPurchase: "DailyCommitmentToPurchase",
        hourlyCommitmentToPurchase: "HourlyCommitmentToPurchase",
        estimatedSavingsPercentage: "EstimatedSavingsPercentage",
        estimatedMonthlySavingsAmount: "EstimatedMonthlySavingsAmount",
        estimatedOnDemandCostWithCurrentCommitment: "EstimatedOnDemandCostWithCurrentCommitment",
      },
    },
    { additionalProperties: s.json() },
  );
