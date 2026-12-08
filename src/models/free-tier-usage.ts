import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreeTierUsage = {
  /**
   * The name of the Amazon Web Services service providing the Free Tier offer. For example, this
   * can be Amazon Elastic Compute Cloud.
   */
  service?: string;
  /**
   * Describes usageType more granularly with the specific Amazon Web Services service API
   * operation. For example, this can be the RunInstances API operation for Amazon Elastic Compute
   * Cloud.
   */
  operation?: string;
  /**
   * Describes the usage details of the offer. For example, this might be Global-BoxUsage:freetrial.
   */
  usageType?: string;
  /** Describes the Amazon Web Services Region for which this offer is applicable */
  region?: string;
  /** Describes the actual usage accrued month-to-day (MTD) that you've used so far. */
  actualUsageAmount?: number;
  /** Describes the forecasted usage by the month that you're expected to use. */
  forecastedUsageAmount?: number;
  /** Describes the maximum usage allowed in Free Tier. */
  limit?: number;
  /** Describes the unit of the usageType, such as Hrs. */
  unit?: string;
  /** The description of the Free Tier offer. */
  description?: string;
  /**
   * Describes the type of the Free Tier offer. For example, the offer can be "12 Months Free",
   * "Always Free", and "Free Trial".
   */
  freeTierType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freeTierUsageSchema: Schema<FreeTierUsage> = s.object<FreeTierUsage>(
  {
    service: s.optional(s.string()),
    operation: s.optional(s.string()),
    usageType: s.optional(s.string()),
    region: s.optional(s.string()),
    actualUsageAmount: s.optional(s.float64()),
    forecastedUsageAmount: s.optional(s.float64()),
    limit: s.optional(s.float64()),
    unit: s.optional(s.string()),
    description: s.optional(s.string()),
    freeTierType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
