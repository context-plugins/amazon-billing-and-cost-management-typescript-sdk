import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Impact = {
  /** The maximum dollar value that's observed for an anomaly. */
  maxImpact: number;
  /**
   * The cumulative dollar difference between the total actual spend and total expected spend. It is
   * calculated as TotalActualSpend - TotalExpectedSpend.
   */
  totalImpact?: number;
  /** The cumulative dollar amount that was actually spent during the anomaly. */
  totalActualSpend?: number;
  /**
   * The cumulative dollar amount that was expected to be spent during the anomaly. It is calculated
   * using advanced machine learning models to determine the typical spending pattern based on
   * historical data for a customer.
   */
  totalExpectedSpend?: number;
  /**
   * The cumulative percentage difference between the total actual spend and total expected spend.
   * It is calculated as (TotalImpact / TotalExpectedSpend) * 100. When TotalExpectedSpend is zero,
   * this field is omitted. Expected spend can be zero in situations such as when you start to use a
   * service for the first time.
   */
  totalImpactPercentage?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const impactSchema: Schema<Impact> = s.object<Impact>(
  {
    maxImpact: s.float64(),
    totalImpact: s.optional(s.float64()),
    totalActualSpend: s.optional(s.float64()),
    totalExpectedSpend: s.optional(s.float64()),
    totalImpactPercentage: s.optional(s.float64()),
    _keysMap: {
      maxImpact: "MaxImpact",
      totalImpact: "TotalImpact",
      totalActualSpend: "TotalActualSpend",
      totalExpectedSpend: "TotalExpectedSpend",
      totalImpactPercentage: "TotalImpactPercentage",
    },
  },
  { additionalProperties: s.json() },
);
