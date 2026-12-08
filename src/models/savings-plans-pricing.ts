import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsPlansPricing = {
  /** The cost of paying for the recommended Savings Plans monthly. */
  monthlySavingsPlansEligibleCost?: number;
  /** Estimated monthly commitment for the Savings Plans. */
  estimatedMonthlyCommitment?: number;
  /** Estimated savings as a percentage of your overall costs after buying the Savings Plans. */
  savingsPercentage?: number;
  /** Estimated On-Demand cost you will pay after buying the Savings Plans. */
  estimatedOnDemandCost?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansPricingSchema: Schema<SavingsPlansPricing> = s.object<SavingsPlansPricing>(
  {
    monthlySavingsPlansEligibleCost: s.optional(s.float64()),
    estimatedMonthlyCommitment: s.optional(s.float64()),
    savingsPercentage: s.optional(s.float64()),
    estimatedOnDemandCost: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
