import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceDetailsSchema, type InstanceDetails } from "./instance-details.js";
import { reservedCapacityDetailsSchema, type ReservedCapacityDetails } from "./reserved-capacity-details.js";

export type ReservationPurchaseRecommendationDetail = {
  /** The account that this Reserved Instance (RI) recommendation is for. */
  accountId?: string;
  instanceDetails?: InstanceDetails;
  /** The number of instances that Amazon Web Services recommends that you purchase. */
  recommendedNumberOfInstancesToPurchase?: string;
  /** The number of normalized units that Amazon Web Services recommends that you purchase. */
  recommendedNormalizedUnitsToPurchase?: string;
  /**
   * The minimum number of instances that you used in an hour during the historical period. Amazon
   * Web Services uses this to calculate your recommended reservation purchases.
   */
  minimumNumberOfInstancesUsedPerHour?: string;
  /**
   * The minimum number of normalized units that you used in an hour during the historical period.
   * Amazon Web Services uses this to calculate your recommended reservation purchases.
   */
  minimumNormalizedUnitsUsedPerHour?: string;
  /**
   * The maximum number of instances that you used in an hour during the historical period. Amazon
   * Web Services uses this to calculate your recommended reservation purchases.
   */
  maximumNumberOfInstancesUsedPerHour?: string;
  /**
   * The maximum number of normalized units that you used in an hour during the historical period.
   * Amazon Web Services uses this to calculate your recommended reservation purchases.
   */
  maximumNormalizedUnitsUsedPerHour?: string;
  /**
   * The average number of instances that you used in an hour during the historical period. Amazon
   * Web Services uses this to calculate your recommended reservation purchases.
   */
  averageNumberOfInstancesUsedPerHour?: string;
  /**
   * The average number of normalized units that you used in an hour during the historical period.
   * Amazon Web Services uses this to calculate your recommended reservation purchases.
   */
  averageNormalizedUnitsUsedPerHour?: string;
  /**
   * The average utilization of your instances. Amazon Web Services uses this to calculate your
   * recommended reservation purchases.
   */
  averageUtilization?: string;
  /**
   * How long Amazon Web Services estimates that it takes for this instance to start saving you
   * money, in months.
   */
  estimatedBreakEvenInMonths?: string;
  /** The currency code that Amazon Web Services used to calculate the costs for this instance. */
  currencyCode?: string;
  /**
   * How much Amazon Web Services estimates that this specific recommendation might save you in a
   * month.
   */
  estimatedMonthlySavingsAmount?: string;
  /**
   * How much Amazon Web Services estimates that this specific recommendation might save you in a
   * month, as a percentage of your overall costs.
   */
  estimatedMonthlySavingsPercentage?: string;
  /** How much Amazon Web Services estimates that you spend on On-Demand Instances in a month. */
  estimatedMonthlyOnDemandCost?: string;
  /**
   * How much Amazon Web Services estimates that you might spend for all usage during the specified
   * historical period if you had a reservation.
   */
  estimatedReservationCostForLookbackPeriod?: string;
  /** How much purchasing this instance costs you upfront. */
  upfrontCost?: string;
  /** How much purchasing this instance costs you on a monthly basis. */
  recurringStandardMonthlyCost?: string;
  reservedCapacityDetails?: ReservedCapacityDetails;
  /**
   * The number of reserved capacity units that Amazon Web Services recommends that you purchase.
   */
  recommendedNumberOfCapacityUnitsToPurchase?: string;
  /**
   * The minimum number of provisioned capacity units that you used in an hour during the historical
   * period. Amazon Web Services uses this to calculate your recommended reservation purchases.
   */
  minimumNumberOfCapacityUnitsUsedPerHour?: string;
  /**
   * The maximum number of provisioned capacity units that you used in an hour during the historical
   * period. Amazon Web Services uses this to calculate your recommended reservation purchases.
   */
  maximumNumberOfCapacityUnitsUsedPerHour?: string;
  /**
   * The average number of provisioned capacity units that you used in an hour during the historical
   * period. Amazon Web Services uses this to calculate your recommended reservation purchases.
   */
  averageNumberOfCapacityUnitsUsedPerHour?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationPurchaseRecommendationDetailSchema: Schema<ReservationPurchaseRecommendationDetail> =
  s.object<ReservationPurchaseRecommendationDetail>(
    {
      accountId: s.optional(s.string()),
      instanceDetails: s.optional(s.lazy(() => instanceDetailsSchema)),
      recommendedNumberOfInstancesToPurchase: s.optional(s.string()),
      recommendedNormalizedUnitsToPurchase: s.optional(s.string()),
      minimumNumberOfInstancesUsedPerHour: s.optional(s.string()),
      minimumNormalizedUnitsUsedPerHour: s.optional(s.string()),
      maximumNumberOfInstancesUsedPerHour: s.optional(s.string()),
      maximumNormalizedUnitsUsedPerHour: s.optional(s.string()),
      averageNumberOfInstancesUsedPerHour: s.optional(s.string()),
      averageNormalizedUnitsUsedPerHour: s.optional(s.string()),
      averageUtilization: s.optional(s.string()),
      estimatedBreakEvenInMonths: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      estimatedMonthlySavingsAmount: s.optional(s.string()),
      estimatedMonthlySavingsPercentage: s.optional(s.string()),
      estimatedMonthlyOnDemandCost: s.optional(s.string()),
      estimatedReservationCostForLookbackPeriod: s.optional(s.string()),
      upfrontCost: s.optional(s.string()),
      recurringStandardMonthlyCost: s.optional(s.string()),
      reservedCapacityDetails: s.optional(s.lazy(() => reservedCapacityDetailsSchema)),
      recommendedNumberOfCapacityUnitsToPurchase: s.optional(s.string()),
      minimumNumberOfCapacityUnitsUsedPerHour: s.optional(s.string()),
      maximumNumberOfCapacityUnitsUsedPerHour: s.optional(s.string()),
      averageNumberOfCapacityUnitsUsedPerHour: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        instanceDetails: "InstanceDetails",
        recommendedNumberOfInstancesToPurchase: "RecommendedNumberOfInstancesToPurchase",
        recommendedNormalizedUnitsToPurchase: "RecommendedNormalizedUnitsToPurchase",
        minimumNumberOfInstancesUsedPerHour: "MinimumNumberOfInstancesUsedPerHour",
        minimumNormalizedUnitsUsedPerHour: "MinimumNormalizedUnitsUsedPerHour",
        maximumNumberOfInstancesUsedPerHour: "MaximumNumberOfInstancesUsedPerHour",
        maximumNormalizedUnitsUsedPerHour: "MaximumNormalizedUnitsUsedPerHour",
        averageNumberOfInstancesUsedPerHour: "AverageNumberOfInstancesUsedPerHour",
        averageNormalizedUnitsUsedPerHour: "AverageNormalizedUnitsUsedPerHour",
        averageUtilization: "AverageUtilization",
        estimatedBreakEvenInMonths: "EstimatedBreakEvenInMonths",
        currencyCode: "CurrencyCode",
        estimatedMonthlySavingsAmount: "EstimatedMonthlySavingsAmount",
        estimatedMonthlySavingsPercentage: "EstimatedMonthlySavingsPercentage",
        estimatedMonthlyOnDemandCost: "EstimatedMonthlyOnDemandCost",
        estimatedReservationCostForLookbackPeriod: "EstimatedReservationCostForLookbackPeriod",
        upfrontCost: "UpfrontCost",
        recurringStandardMonthlyCost: "RecurringStandardMonthlyCost",
        reservedCapacityDetails: "ReservedCapacityDetails",
        recommendedNumberOfCapacityUnitsToPurchase: "RecommendedNumberOfCapacityUnitsToPurchase",
        minimumNumberOfCapacityUnitsUsedPerHour: "MinimumNumberOfCapacityUnitsUsedPerHour",
        maximumNumberOfCapacityUnitsUsedPerHour: "MaximumNumberOfCapacityUnitsUsedPerHour",
        averageNumberOfCapacityUnitsUsedPerHour: "AverageNumberOfCapacityUnitsUsedPerHour",
      },
    },
    { additionalProperties: s.json() },
  );
