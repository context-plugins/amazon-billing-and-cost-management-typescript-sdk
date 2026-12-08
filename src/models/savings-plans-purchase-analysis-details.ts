import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendationDetailHourlyMetricsSchema,
  type RecommendationDetailHourlyMetrics,
} from "./recommendation-detail-hourly-metrics.js";

export type SavingsPlansPurchaseAnalysisDetails = {
  /** The currency code used for the analysis. */
  currencyCode?: string;
  /** The lookback period in hours that's used to generate the analysis. */
  lookbackPeriodInHours?: string;
  /** The average value of hourly coverage over the lookback period. */
  currentAverageCoverage?: string;
  /** The average value of hourly On-Demand spend over the lookback period. */
  currentAverageHourlyOnDemandSpend?: string;
  /** The highest value of hourly On-Demand spend over the lookback period. */
  currentMaximumHourlyOnDemandSpend?: string;
  /** The lowest value of hourly On-Demand spend over the lookback period. */
  currentMinimumHourlyOnDemandSpend?: string;
  /** The current total On-Demand spend over the lookback period. */
  currentOnDemandSpend?: string;
  /** The existing hourly commitment for the Savings Plan type. */
  existingHourlyCommitment?: string;
  /** The recommended or custom hourly commitment. */
  hourlyCommitmentToPurchase?: string;
  /** The estimated coverage of the Savings Plan. */
  estimatedAverageCoverage?: string;
  /** The estimated utilization of the Savings Plan. */
  estimatedAverageUtilization?: string;
  /** The estimated monthly savings amount based on the Savings Plan. */
  estimatedMonthlySavingsAmount?: string;
  /**
   * The remaining On-Demand cost estimated to not be covered by the Savings Plan over the length of
   * the lookback period.
   */
  estimatedOnDemandCost?: string;
  /**
   * The estimated On-Demand cost you expect with no additional commitment based on your usage of
   * the selected time period and the Savings Plan you own.
   */
  estimatedOnDemandCostWithCurrentCommitment?: string;
  /**
   * The estimated return on investment that's based on the Savings Plan and estimated savings. This
   * is calculated as estimatedSavingsAmount/estimatedSPCost*100.
   */
  estimatedRoi?: string;
  /**
   * The estimated savings amount that's based on the Savings Plan over the length of the lookback
   * period.
   */
  estimatedSavingsAmount?: string;
  /**
   * The estimated savings percentage relative to the total cost over the cost calculation lookback
   * period.
   */
  estimatedSavingsPercentage?: string;
  /** The estimated cost of the Savings Plan over the length of the lookback period. */
  estimatedCommitmentCost?: string;
  /** The date and time of the last hour that went into the analysis. */
  latestUsageTimestamp?: string;
  /** The upfront cost of the Savings Plan based on the selected payment option. */
  upfrontCost?: string;
  /** Additional metadata that might be applicable to the commitment. */
  additionalMetadata?: string;
  /** The related hourly cost, coverage, and utilization metrics over the lookback period. */
  metricsOverLookbackPeriod?: RecommendationDetailHourlyMetrics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansPurchaseAnalysisDetailsSchema: Schema<SavingsPlansPurchaseAnalysisDetails> =
  s.object<SavingsPlansPurchaseAnalysisDetails>(
    {
      currencyCode: s.optional(s.string()),
      lookbackPeriodInHours: s.optional(s.string()),
      currentAverageCoverage: s.optional(s.string()),
      currentAverageHourlyOnDemandSpend: s.optional(s.string()),
      currentMaximumHourlyOnDemandSpend: s.optional(s.string()),
      currentMinimumHourlyOnDemandSpend: s.optional(s.string()),
      currentOnDemandSpend: s.optional(s.string()),
      existingHourlyCommitment: s.optional(s.string()),
      hourlyCommitmentToPurchase: s.optional(s.string()),
      estimatedAverageCoverage: s.optional(s.string()),
      estimatedAverageUtilization: s.optional(s.string()),
      estimatedMonthlySavingsAmount: s.optional(s.string()),
      estimatedOnDemandCost: s.optional(s.string()),
      estimatedOnDemandCostWithCurrentCommitment: s.optional(s.string()),
      estimatedRoi: s.optional(s.string()),
      estimatedSavingsAmount: s.optional(s.string()),
      estimatedSavingsPercentage: s.optional(s.string()),
      estimatedCommitmentCost: s.optional(s.string()),
      latestUsageTimestamp: s.optional(s.string()),
      upfrontCost: s.optional(s.string()),
      additionalMetadata: s.optional(s.string()),
      metricsOverLookbackPeriod: s.optional(s.array(s.lazy(() => recommendationDetailHourlyMetricsSchema))),
      _keysMap: {
        currencyCode: "CurrencyCode",
        lookbackPeriodInHours: "LookbackPeriodInHours",
        currentAverageCoverage: "CurrentAverageCoverage",
        currentAverageHourlyOnDemandSpend: "CurrentAverageHourlyOnDemandSpend",
        currentMaximumHourlyOnDemandSpend: "CurrentMaximumHourlyOnDemandSpend",
        currentMinimumHourlyOnDemandSpend: "CurrentMinimumHourlyOnDemandSpend",
        currentOnDemandSpend: "CurrentOnDemandSpend",
        existingHourlyCommitment: "ExistingHourlyCommitment",
        hourlyCommitmentToPurchase: "HourlyCommitmentToPurchase",
        estimatedAverageCoverage: "EstimatedAverageCoverage",
        estimatedAverageUtilization: "EstimatedAverageUtilization",
        estimatedMonthlySavingsAmount: "EstimatedMonthlySavingsAmount",
        estimatedOnDemandCost: "EstimatedOnDemandCost",
        estimatedOnDemandCostWithCurrentCommitment: "EstimatedOnDemandCostWithCurrentCommitment",
        estimatedRoi: "EstimatedROI",
        estimatedSavingsAmount: "EstimatedSavingsAmount",
        estimatedSavingsPercentage: "EstimatedSavingsPercentage",
        estimatedCommitmentCost: "EstimatedCommitmentCost",
        latestUsageTimestamp: "LatestUsageTimestamp",
        upfrontCost: "UpfrontCost",
        additionalMetadata: "AdditionalMetadata",
        metricsOverLookbackPeriod: "MetricsOverLookbackPeriod",
      },
    },
    { additionalProperties: s.json() },
  );
