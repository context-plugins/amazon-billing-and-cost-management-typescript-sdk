import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReservationAggregates = {
  /** The percentage of reservation time that you used. */
  utilizationPercentage?: string;
  /**
   * The percentage of Amazon EC2 reservation time that you used. It's converted to normalized
   * units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.
   */
  utilizationPercentageInUnits?: string;
  /** How many reservation hours that you purchased. */
  purchasedHours?: string;
  /**
   * The number of Amazon EC2 reservation hours that you purchased. It's converted to normalized
   * units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.
   */
  purchasedUnits?: string;
  /** The total number of reservation hours that you used. */
  totalActualHours?: string;
  /**
   * The total number of Amazon EC2 reservation hours that you used. It's converted to normalized
   * units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.
   */
  totalActualUnits?: string;
  /** The number of reservation hours that you didn't use. */
  unusedHours?: string;
  /**
   * The number of Amazon EC2 reservation hours that you didn't use. It's converted to normalized
   * units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.
   */
  unusedUnits?: string;
  /** How much your reservation costs if charged On-Demand rates. */
  onDemandCostOfRiHoursUsed?: string;
  /**
   * How much you saved due to purchasing and utilizing reservation. Amazon Web Services calculates
   * this by subtracting TotalAmortizedFee from OnDemandCostOfRIHoursUsed.
   */
  netRiSavings?: string;
  /** How much you might save if you use your entire reservation. */
  totalPotentialRiSavings?: string;
  /** The upfront cost of your reservation. It's amortized over the reservation period. */
  amortizedUpfrontFee?: string;
  /** The monthly cost of your reservation. It's amortized over the reservation period. */
  amortizedRecurringFee?: string;
  /** The total cost of your reservation. It's amortized over the reservation period. */
  totalAmortizedFee?: string;
  /** The cost of unused hours for your reservation. */
  riCostForUnusedHours?: string;
  /** The realized savings because of purchasing and using a reservation. */
  realizedSavings?: string;
  /** The unrealized savings because of purchasing and using a reservation. */
  unrealizedSavings?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationAggregatesSchema: Schema<ReservationAggregates> = s.object<ReservationAggregates>(
  {
    utilizationPercentage: s.optional(s.string()),
    utilizationPercentageInUnits: s.optional(s.string()),
    purchasedHours: s.optional(s.string()),
    purchasedUnits: s.optional(s.string()),
    totalActualHours: s.optional(s.string()),
    totalActualUnits: s.optional(s.string()),
    unusedHours: s.optional(s.string()),
    unusedUnits: s.optional(s.string()),
    onDemandCostOfRiHoursUsed: s.optional(s.string()),
    netRiSavings: s.optional(s.string()),
    totalPotentialRiSavings: s.optional(s.string()),
    amortizedUpfrontFee: s.optional(s.string()),
    amortizedRecurringFee: s.optional(s.string()),
    totalAmortizedFee: s.optional(s.string()),
    riCostForUnusedHours: s.optional(s.string()),
    realizedSavings: s.optional(s.string()),
    unrealizedSavings: s.optional(s.string()),
    _keysMap: {
      utilizationPercentage: "UtilizationPercentage",
      utilizationPercentageInUnits: "UtilizationPercentageInUnits",
      purchasedHours: "PurchasedHours",
      purchasedUnits: "PurchasedUnits",
      totalActualHours: "TotalActualHours",
      totalActualUnits: "TotalActualUnits",
      unusedHours: "UnusedHours",
      unusedUnits: "UnusedUnits",
      onDemandCostOfRiHoursUsed: "OnDemandCostOfRIHoursUsed",
      netRiSavings: "NetRISavings",
      totalPotentialRiSavings: "TotalPotentialRISavings",
      amortizedUpfrontFee: "AmortizedUpfrontFee",
      amortizedRecurringFee: "AmortizedRecurringFee",
      totalAmortizedFee: "TotalAmortizedFee",
      riCostForUnusedHours: "RICostForUnusedHours",
      realizedSavings: "RealizedSavings",
      unrealizedSavings: "UnrealizedSavings",
    },
  },
  { additionalProperties: s.json() },
);
