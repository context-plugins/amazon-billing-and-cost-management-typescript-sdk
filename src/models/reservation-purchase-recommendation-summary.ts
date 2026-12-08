import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReservationPurchaseRecommendationSummary = {
  /**
   * The total amount that Amazon Web Services estimates that this recommendation could save you in
   * a month.
   */
  totalEstimatedMonthlySavingsAmount?: string;
  /**
   * The total amount that Amazon Web Services estimates that this recommendation could save you in
   * a month, as a percentage of your costs.
   */
  totalEstimatedMonthlySavingsPercentage?: string;
  /** The currency code used for this recommendation. */
  currencyCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationPurchaseRecommendationSummarySchema: Schema<ReservationPurchaseRecommendationSummary> =
  s.object<ReservationPurchaseRecommendationSummary>(
    {
      totalEstimatedMonthlySavingsAmount: s.optional(s.string()),
      totalEstimatedMonthlySavingsPercentage: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      _keysMap: {
        totalEstimatedMonthlySavingsAmount: "TotalEstimatedMonthlySavingsAmount",
        totalEstimatedMonthlySavingsPercentage: "TotalEstimatedMonthlySavingsPercentage",
        currencyCode: "CurrencyCode",
      },
    },
    { additionalProperties: s.json() },
  );
