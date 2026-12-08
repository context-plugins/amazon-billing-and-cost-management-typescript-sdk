import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RightsizingRecommendationSummary = {
  /** The total number of instance recommendations. */
  totalRecommendationCount?: string;
  /** The estimated total savings resulting from modifications, on a monthly basis. */
  estimatedTotalMonthlySavingsAmount?: string;
  /** The currency code that Amazon Web Services used to calculate the savings. */
  savingsCurrencyCode?: string;
  /**
   * The savings percentage based on the recommended modifications. It's relative to the total
   * On-Demand costs that are associated with these instances.
   */
  savingsPercentage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rightsizingRecommendationSummarySchema: Schema<RightsizingRecommendationSummary> =
  s.object<RightsizingRecommendationSummary>(
    {
      totalRecommendationCount: s.optional(s.string()),
      estimatedTotalMonthlySavingsAmount: s.optional(s.string()),
      savingsCurrencyCode: s.optional(s.string()),
      savingsPercentage: s.optional(s.string()),
      _keysMap: {
        totalRecommendationCount: "TotalRecommendationCount",
        estimatedTotalMonthlySavingsAmount: "EstimatedTotalMonthlySavingsAmount",
        savingsCurrencyCode: "SavingsCurrencyCode",
        savingsPercentage: "SavingsPercentage",
      },
    },
    { additionalProperties: s.json() },
  );
