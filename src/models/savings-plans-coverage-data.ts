import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsPlansCoverageData = {
  /** The amount of your Amazon Web Services usage that's covered by a Savings Plans. */
  spendCoveredBySavingsPlans?: string;
  /** The cost of your Amazon Web Services usage at the public On-Demand rate. */
  onDemandCost?: string;
  /** The total cost of your Amazon Web Services usage, regardless of your purchase option. */
  totalCost?: string;
  /**
   * The percentage of your existing Savings Plans covered usage, divided by all of your eligible
   * Savings Plans usage in an account (or set of accounts).
   */
  coveragePercentage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansCoverageDataSchema: Schema<SavingsPlansCoverageData> =
  s.object<SavingsPlansCoverageData>(
    {
      spendCoveredBySavingsPlans: s.optional(s.string()),
      onDemandCost: s.optional(s.string()),
      totalCost: s.optional(s.string()),
      coveragePercentage: s.optional(s.string()),
      _keysMap: {
        spendCoveredBySavingsPlans: "SpendCoveredBySavingsPlans",
        onDemandCost: "OnDemandCost",
        totalCost: "TotalCost",
        coveragePercentage: "CoveragePercentage",
      },
    },
    { additionalProperties: s.json() },
  );
