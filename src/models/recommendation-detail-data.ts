import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountScopeRecommendationDetailDataSchema,
  type AccountScopeRecommendationDetailData,
} from "./account-scope-recommendation-detail-data.js";
import { lookbackPeriodInDaysSchema, type LookbackPeriodInDays } from "./lookback-period-in-days.js";
import {
  paymentOptionRecommendationDetailDataSchema,
  type PaymentOptionRecommendationDetailData,
} from "./payment-option-recommendation-detail-data.js";
import {
  recommendationDetailHourlyMetricsSchema,
  type RecommendationDetailHourlyMetrics,
} from "./recommendation-detail-hourly-metrics.js";
import {
  savingsPlansTypeRecommendationDetailDataSchema,
  type SavingsPlansTypeRecommendationDetailData,
} from "./savings-plans-type-recommendation-detail-data.js";
import {
  termInYearsRecommendationDetailDataSchema,
  type TermInYearsRecommendationDetailData,
} from "./term-in-years-recommendation-detail-data.js";

export type RecommendationDetailData = {
  /**
   * The account scope that you want your recommendations for. Amazon Web Services calculates
   * recommendations including the management account and member accounts if the value is set to
   * PAYER. If the value is LINKED, recommendations are calculated for individual member accounts
   * only.
   */
  accountScope?: AccountScopeRecommendationDetailData;
  /**
   * How many days of previous usage that Amazon Web Services considers when making this
   * recommendation.
   */
  lookbackPeriodInDays?: LookbackPeriodInDays;
  /** The requested Savings Plan recommendation type. */
  savingsPlansType?: SavingsPlansTypeRecommendationDetailData;
  /** The term of the commitment in years. */
  termInYears?: TermInYearsRecommendationDetailData;
  /** The payment option for the commitment (for example, All Upfront or No Upfront). */
  paymentOption?: PaymentOptionRecommendationDetailData;
  /** The AccountID that the recommendation is generated for. */
  accountId?: string;
  /**
   * The currency code that Amazon Web Services used to generate the recommendation and present
   * potential savings.
   */
  currencyCode?: string;
  /** The instance family of the recommended Savings Plan. */
  instanceFamily?: string;
  /** The region the recommendation is generated for. */
  region?: string;
  /** The unique ID that's used to distinguish Savings Plans from one another. */
  offeringId?: string;
  generationTimestamp?: string;
  latestUsageTimestamp?: string;
  /**
   * The average value of hourly On-Demand spend over the lookback period of the applicable usage
   * type.
   */
  currentAverageHourlyOnDemandSpend?: string;
  /**
   * The highest value of hourly On-Demand spend over the lookback period of the applicable usage
   * type.
   */
  currentMaximumHourlyOnDemandSpend?: string;
  /**
   * The lowest value of hourly On-Demand spend over the lookback period of the applicable usage
   * type.
   */
  currentMinimumHourlyOnDemandSpend?: string;
  /** The estimated utilization of the recommended Savings Plan. */
  estimatedAverageUtilization?: string;
  /** The estimated monthly savings amount based on the recommended Savings Plan. */
  estimatedMonthlySavingsAmount?: string;
  /**
   * The remaining On-Demand cost estimated to not be covered by the recommended Savings Plan, over
   * the length of the lookback period.
   */
  estimatedOnDemandCost?: string;
  /**
   * The estimated On-Demand costs you expect with no additional commitment, based on your usage of
   * the selected time period and the Savings Plan you own.
   */
  estimatedOnDemandCostWithCurrentCommitment?: string;
  /**
   * The estimated return on investment that's based on the recommended Savings Plan that you
   * purchased. This is calculated as estimatedSavingsAmount/estimatedSPCost*100.
   */
  estimatedRoi?: string;
  /** The cost of the recommended Savings Plan over the length of the lookback period. */
  estimatedSpCost?: string;
  /**
   * The estimated savings amount that's based on the recommended Savings Plan over the length of
   * the lookback period.
   */
  estimatedSavingsAmount?: string;
  /**
   * The estimated savings percentage relative to the total cost of applicable On-Demand usage over
   * the lookback period.
   */
  estimatedSavingsPercentage?: string;
  /** The existing hourly commitment for the Savings Plan type. */
  existingHourlyCommitment?: string;
  /**
   * The recommended hourly commitment level for the Savings Plan type and the configuration that's
   * based on the usage during the lookback period.
   */
  hourlyCommitmentToPurchase?: string;
  /** The upfront cost of the recommended Savings Plan, based on the selected payment option. */
  upfrontCost?: string;
  /** The average value of hourly coverage over the lookback period. */
  currentAverageCoverage?: string;
  /** The estimated coverage of the recommended Savings Plan. */
  estimatedAverageCoverage?: string;
  /** The related hourly cost, coverage, and utilization metrics over the lookback period. */
  metricsOverLookbackPeriod?: RecommendationDetailHourlyMetrics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationDetailDataSchema: Schema<RecommendationDetailData> =
  s.object<RecommendationDetailData>(
    {
      accountScope: s.optional(s.lazy(() => accountScopeRecommendationDetailDataSchema)),
      lookbackPeriodInDays: s.optional(s.lazy(() => lookbackPeriodInDaysSchema)),
      savingsPlansType: s.optional(s.lazy(() => savingsPlansTypeRecommendationDetailDataSchema)),
      termInYears: s.optional(s.lazy(() => termInYearsRecommendationDetailDataSchema)),
      paymentOption: s.optional(s.lazy(() => paymentOptionRecommendationDetailDataSchema)),
      accountId: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      instanceFamily: s.optional(s.string()),
      region: s.optional(s.string()),
      offeringId: s.optional(s.string()),
      generationTimestamp: s.optional(s.string()),
      latestUsageTimestamp: s.optional(s.string()),
      currentAverageHourlyOnDemandSpend: s.optional(s.string()),
      currentMaximumHourlyOnDemandSpend: s.optional(s.string()),
      currentMinimumHourlyOnDemandSpend: s.optional(s.string()),
      estimatedAverageUtilization: s.optional(s.string()),
      estimatedMonthlySavingsAmount: s.optional(s.string()),
      estimatedOnDemandCost: s.optional(s.string()),
      estimatedOnDemandCostWithCurrentCommitment: s.optional(s.string()),
      estimatedRoi: s.optional(s.string()),
      estimatedSpCost: s.optional(s.string()),
      estimatedSavingsAmount: s.optional(s.string()),
      estimatedSavingsPercentage: s.optional(s.string()),
      existingHourlyCommitment: s.optional(s.string()),
      hourlyCommitmentToPurchase: s.optional(s.string()),
      upfrontCost: s.optional(s.string()),
      currentAverageCoverage: s.optional(s.string()),
      estimatedAverageCoverage: s.optional(s.string()),
      metricsOverLookbackPeriod: s.optional(s.array(s.lazy(() => recommendationDetailHourlyMetricsSchema))),
      _keysMap: {
        accountScope: "AccountScope",
        lookbackPeriodInDays: "LookbackPeriodInDays",
        savingsPlansType: "SavingsPlansType",
        termInYears: "TermInYears",
        paymentOption: "PaymentOption",
        accountId: "AccountId",
        currencyCode: "CurrencyCode",
        instanceFamily: "InstanceFamily",
        region: "Region",
        offeringId: "OfferingId",
        generationTimestamp: "GenerationTimestamp",
        latestUsageTimestamp: "LatestUsageTimestamp",
        currentAverageHourlyOnDemandSpend: "CurrentAverageHourlyOnDemandSpend",
        currentMaximumHourlyOnDemandSpend: "CurrentMaximumHourlyOnDemandSpend",
        currentMinimumHourlyOnDemandSpend: "CurrentMinimumHourlyOnDemandSpend",
        estimatedAverageUtilization: "EstimatedAverageUtilization",
        estimatedMonthlySavingsAmount: "EstimatedMonthlySavingsAmount",
        estimatedOnDemandCost: "EstimatedOnDemandCost",
        estimatedOnDemandCostWithCurrentCommitment: "EstimatedOnDemandCostWithCurrentCommitment",
        estimatedRoi: "EstimatedROI",
        estimatedSpCost: "EstimatedSPCost",
        estimatedSavingsAmount: "EstimatedSavingsAmount",
        estimatedSavingsPercentage: "EstimatedSavingsPercentage",
        existingHourlyCommitment: "ExistingHourlyCommitment",
        hourlyCommitmentToPurchase: "HourlyCommitmentToPurchase",
        upfrontCost: "UpfrontCost",
        currentAverageCoverage: "CurrentAverageCoverage",
        estimatedAverageCoverage: "EstimatedAverageCoverage",
        metricsOverLookbackPeriod: "MetricsOverLookbackPeriod",
      },
    },
    { additionalProperties: s.json() },
  );
