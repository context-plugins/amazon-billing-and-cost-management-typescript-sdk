import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BusinessSupportTierCharge = {
  /**
   * A human-readable description of the pricing tier, including the spend range and percentage rate
   * applied.
   */
  tierDescription: string;
  /** The percentage rate applied to Support-eligible spend within this pricing tier. */
  tierRate: string;
  /** The amount of Support-eligible spend that falls within this pricing tier. */
  usageSlice: string;
  /** The Business Support charge amount calculated for this pricing tier. */
  tierCharge: string;
  /** The start date of the charge period for this tier charge. */
  chargePeriodStartDate?: string;
  /** The end date of the charge period for this tier charge. */
  chargePeriodEndDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const businessSupportTierChargeSchema: Schema<BusinessSupportTierCharge> =
  s.object<BusinessSupportTierCharge>(
    {
      tierDescription: s.string(),
      tierRate: s.string(),
      usageSlice: s.string(),
      tierCharge: s.string(),
      chargePeriodStartDate: s.optional(s.string()),
      chargePeriodEndDate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
