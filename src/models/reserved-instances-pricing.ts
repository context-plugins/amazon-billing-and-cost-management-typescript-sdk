import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReservedInstancesPricing = {
  /**
   * The remaining On-Demand cost estimated to not be covered by the recommended reserved instance,
   * over the length of the lookback period.
   */
  estimatedOnDemandCost?: number;
  /** The cost of paying for the recommended reserved instance monthly. */
  monthlyReservationEligibleCost?: number;
  /**
   * The savings percentage relative to the total On-Demand costs that are associated with this
   * instance.
   */
  savingsPercentage?: number;
  /**
   * The estimated cost of your recurring monthly fees for the recommended reserved instance across
   * the month.
   */
  estimatedMonthlyAmortizedReservationCost?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstancesPricingSchema: Schema<ReservedInstancesPricing> =
  s.object<ReservedInstancesPricing>(
    {
      estimatedOnDemandCost: s.optional(s.float64()),
      monthlyReservationEligibleCost: s.optional(s.float64()),
      savingsPercentage: s.optional(s.float64()),
      estimatedMonthlyAmortizedReservationCost: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
